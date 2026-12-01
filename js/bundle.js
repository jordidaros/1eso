// BUNDLE AUTÒNOM PER A FUNCIONAR SENSE RESTRICCIONS CORS (FILE:// I HTTP)
(() => {
    // -------------------------------------------------------------
    // 1. DADES INICIALS D'ALUMNES I CLASSES
    // -------------------------------------------------------------
// Dades inicials d'alumnes, professors i classes per a provar i usar la plataforma

const DEFAULT_TEACHERS = [
    { 
        id: 'jordi', 
        username: 'jordi', 
        nom: 'Jordi Daròs', 
        password: 'ies2026', 
        classes: ['BCE', 'FG'],
        icon: '👨‍🏫'
    },
    { 
        id: 'alfonso', 
        username: 'alfonso', 
        nom: 'Alfonso', 
        password: 'ies2026', 
        classes: ['AD'],
        icon: '👨‍🏫'
    },
    { 
        id: 'admin', 
        username: 'admin', 
        nom: 'Administrador (Totes les classes)', 
        password: 'ies2026', 
        classes: ['BCE', 'FG', 'AD'],
        icon: '⚙️'
    }
];

const DEFAULT_CLASSES = [
    { id: 'BCE', nom: 'Classe B - C - E', professor: 'Jordi Daròs', grups: ['1B', '1C', '1E'] },
    { id: 'FG', nom: 'Classe F - G', professor: 'Jordi Daròs', grups: ['1F', '1G'] },
    { id: 'AD', nom: 'Classe A - D', professor: 'Alfonso', grups: ['1A', '1D'] }
];

const DEFAULT_GRUPS = [
    { id: '1B', classeId: 'BCE', nom: '1r ESO B' },
    { id: '1C', classeId: 'BCE', nom: '1r ESO C' },
    { id: '1E', classeId: 'BCE', nom: '1r ESO E' },
    { id: '1F', classeId: 'FG', nom: '1r ESO F' },
    { id: '1G', classeId: 'FG', nom: '1r ESO G' },
    { id: '1A', classeId: 'AD', nom: '1r ESO A' },
    { id: '1D', classeId: 'AD', nom: '1r ESO D' }
];

const AVATARS = [
    // 8 Avatars bàsics gratuïts
    { id: 'robot-1', icon: '🤖', nom: 'CiberBot' },
    { id: 'fox-1', icon: '🦊', nom: 'Guilla Àgil' },
    { id: 'rocket-1', icon: '🚀', nom: 'Coet Espacial' },
    { id: 'owl-1', icon: '🦉', nom: 'Mussol Savi' },
    { id: 'cat-1', icon: '🐱', nom: 'Gat Còsmic' },
    { id: 'dragon-1', icon: '🐉', nom: 'Drac Digital' },
    { id: 'star-1', icon: '⭐', nom: 'Estrela Ninja' },
    { id: 'gamer-1', icon: '🎮', nom: 'Pixel Gamer' },
    // 6 Avatars exclusius del Pack de la Tenda (1 CiberCoin)
    { id: 'vip-ninja', icon: '🥷', nom: 'CiberNinja', packId: 'BEN_PACK_AVATARS_1' },
    { id: 'vip-astro', icon: '🧑‍🚀', nom: 'Astronauta', packId: 'BEN_PACK_AVATARS_1' },
    { id: 'vip-lion', icon: '🦁', nom: 'Lleó Daurat', packId: 'BEN_PACK_AVATARS_1' },
    { id: 'vip-unicorn', icon: '🦄', nom: 'Unicorn Neó', packId: 'BEN_PACK_AVATARS_1' },
    { id: 'vip-wizard', icon: '🧙', nom: 'Mag del Codi', packId: 'BEN_PACK_AVATARS_1' },
    { id: 'vip-alien', icon: '👾', nom: 'Invader Retro', packId: 'BEN_PACK_AVATARS_1' }
];

// Insígnies oficials atorgades pel professorat per a la Classe FG (1r ESO F i 1r ESO G)
const OFFICIAL_FG_BADGES = [
    {
        id: 's-fg-01',
        pattern: ['albalat', 'dario'],
        nomReal: 'Albalat Crisán, Dario',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'robot-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-02',
        pattern: ['belmonte', 'martina'],
        nomReal: 'Belmonte Cepeda, Martina',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'cat-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-04',
        pattern: ['berzosa', 'alan'],
        nomReal: 'Berzosa Alfaro, Alan',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'gamer-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A7', 'B1_A12']
    },
    {
        id: 's-fg-05',
        pattern: ['forner', 'carlos'],
        nomReal: 'Forner Vicente, Carlos',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'fox-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-06',
        pattern: ['garcia', 'carles'],
        nomReal: 'García de la Fuente, Carles',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'dragon-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-07',
        pattern: ['garvi', 'alba'],
        nomReal: 'Garví Viñas, Alba',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'owl-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-08',
        pattern: ['gor', 'gonzalo'],
        nomReal: 'Gor García, Gonzalo',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'rocket-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A12']
    },
    {
        id: 's-fg-09',
        pattern: ['loaiza', 'luciana'],
        nomReal: 'Loaiza Osorio, Luciana',
        classeId: 'FG',
        grupId: '1F',
        avatar: 'cat-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-10',
        pattern: ['lopez', 'chloe'],
        nomReal: 'López Hernández, Chloe',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'star-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11']
    },
    {
        id: 's-fg-11',
        pattern: ['monfort', 'marc'],
        nomReal: 'Monfort Hidalgo, Marc',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'robot-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11']
    },
    {
        id: 's-fg-12',
        pattern: ['puertas', 'thais'],
        nomReal: 'Puertas Beltrán, Thais',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'fox-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A12']
    },
    {
        id: 's-fg-13',
        pattern: ['rodriguez', 'alex'],
        nomReal: 'Rodríguez Cabañero, Àlex',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'gamer-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-14',
        pattern: ['rogla', 'roi'],
        nomReal: 'Roglá Rovira, Roi',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'rocket-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-15',
        pattern: ['serra', 'marc'],
        nomReal: 'Serra Villa, Marc',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'dragon-1',
        badges: ['B1_A2', 'B1_A3', 'B1_A4', 'B1_A6', 'B1_A7', 'B1_A12']
    },
    {
        id: 's-fg-16',
        pattern: ['torres', 'juan pablo'],
        nomReal: 'Torres Barberá, Juan Pablo',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'owl-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-17',
        pattern: ['villena', 'mateo'],
        nomReal: 'Villena Mechó, Mateo',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'fox-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-fg-18',
        pattern: ['vivas', 'julen'],
        nomReal: 'Vivas Mascarós, Julen',
        classeId: 'FG',
        grupId: '1G',
        avatar: 'robot-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    }
];

// Insígnies oficials atorgades pel professorat per a la Classe BCE (1r ESO B, 1r ESO C i 1r ESO E)
const OFFICIAL_BCE_BADGES = [
    {
        id: 's-bce-01',
        pattern: ['almela', 'aran'],
        nomReal: 'Almela Moya, Àran',
        nia: '11529252',
        classeId: 'BCE',
        grupId: '1C',
        avatar: 'robot-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-02',
        pattern: ['alonso', 'chitu'],
        nomReal: 'Alonso Chitu, Joaquín Albert (Ximo)',
        nia: '11446376',
        classeId: 'BCE',
        grupId: '1B',
        avatar: 'gamer-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8']
    },
    {
        id: 's-bce-03',
        pattern: ['andreu', 'julen'],
        nomReal: 'Andreu Esteve, Julen',
        nia: '11456272',
        classeId: 'BCE',
        grupId: '1B',
        avatar: 'rocket-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-04',
        pattern: ['aouache', 'nour'],
        nomReal: 'Aouache Hallil, Nour',
        nia: '11449213',
        classeId: 'BCE',
        grupId: '1C',
        avatar: 'cat-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-05',
        pattern: ['arnau', 'marc'],
        nomReal: 'Arnau Ferreres, Marc',
        nia: '11512454',
        classeId: 'BCE',
        grupId: '1C',
        avatar: 'fox-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-06',
        pattern: ['berenguer', 'danna'],
        nomReal: 'Berenguer Casares, Danna',
        nia: '11530352',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'star-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-07',
        pattern: ['callau', 'manuel'],
        nomReal: 'Callau Cabezudo, Manuel',
        nia: '11508493',
        classeId: 'BCE',
        grupId: '1C',
        avatar: 'owl-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-08',
        pattern: ['campos', 'josep'],
        nomReal: 'Campos Segarra, Josep',
        nia: '11495076',
        classeId: 'BCE',
        grupId: '1B',
        avatar: 'dragon-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A5', 'B1_A7', 'B1_A12']
    },
    {
        id: 's-bce-09',
        pattern: ['espinosa', 'erik'],
        nomReal: 'Espinosa Monzonís, Erik',
        nia: '11546499',
        classeId: 'BCE',
        grupId: '1C',
        avatar: 'gamer-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9']
    },
    {
        id: 's-bce-10',
        pattern: ['galindo', 'unai'],
        nomReal: 'Galindo Ventura, Unai',
        nia: '11541217',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'robot-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-11',
        pattern: ['munoz', 'yeray'],
        nomReal: 'Muñoz Silvestre, Yeray',
        nia: '11530599',
        classeId: 'BCE',
        grupId: '1B',
        avatar: 'rocket-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-12',
        pattern: ['nikolaus', 'vega'],
        nomReal: 'Nikolaus Hervás, Vega',
        nia: '11495095',
        classeId: 'BCE',
        grupId: '1B',
        avatar: 'cat-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-13',
        pattern: ['plaza', 'hector'],
        nomReal: 'Plaza Hernández, Héctor',
        nia: '11538548',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'owl-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-14',
        pattern: ['saez', 'joan'],
        nomReal: 'Sáez Reolid, Joan',
        nia: '11517614',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'fox-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    },
    {
        id: 's-bce-15',
        pattern: ['serrano', 'ruben'],
        nomReal: 'Serrano Sánchez, Rubén',
        nia: '11495521',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'dragon-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8']
    },
    {
        id: 's-bce-16',
        pattern: ['traves', 'anna'],
        nomReal: 'Través Gaspar, Anna',
        nia: '11515864',
        classeId: 'BCE',
        grupId: '1E',
        avatar: 'star-1',
        badges: ['B1_A1', 'B1_A2', 'B1_A3', 'B1_A4', 'B1_A5', 'B1_A6', 'B1_A7', 'B1_A8', 'B1_A9', 'B1_A10', 'B1_A11', 'B1_A12']
    }
];

const DEFAULT_STUDENTS = [
    // Alumne de Prova per a test i revisió del sistema
    { 
        id: 's-test-01', nomReal: 'Usuari de Prova', nia: '10829999', password: 'ies1234', pin: '1234', alies: 'TesterPro', classeId: 'BCE', grupId: '1B', avatar: 'robot-1', onboardingCompletat: true, 
        punts: 825, punts_aules: 550,
        insignies: ['B1_OK', 'B1_PRO', 'ESP_01', 'ESP_02', 'ESP_03', 'KHT_01'],
        insigniaDestacada: 'KHT_01',
        mecaStats: { maxLevel: 5, records: { 'mec-1': { maxPpm: 42, bestPrecisio: 98, completions: 3 } } }
    },
    
    // Classe BCE (Professor: Jordi Daròs - 1r ESO B, 1r ESO C i 1r ESO E - Alumnat Oficial amb insígnies assignades)
    ...OFFICIAL_BCE_BADGES.map(s => {
        const pts = s.badges.length * 50;
        const curLvl = pts >= 600 ? 4 : (pts >= 300 ? 3 : (pts >= 100 ? 2 : 1));
        const levelBadges = [];
        for (let i = 1; i <= curLvl; i++) levelBadges.push(`N${i}`);
        return {
            id: s.id,
            nomReal: s.nomReal,
            nia: s.nia,
            password: 'ies1234',
            pin: '1234',
            alies: '',
            classeId: s.classeId,
            grupId: s.grupId,
            avatar: s.avatar || 'robot-1',
            onboardingCompletat: false,
            punts: pts,
            punts_aules: pts,
            insignies: ['ESP_01', ...s.badges, ...levelBadges],
            mecaStats: { maxLevel: 0, records: {} }
        };
    }),
    
    // Classe FG (Professor: Jordi Daròs - 1r ESO F i 1r ESO G - Alumnat Oficial amb insígnies assignades)
    ...OFFICIAL_FG_BADGES.map((s, idx) => {
        const pts = s.badges.length * 50;
        const curLvl = pts >= 600 ? 4 : (pts >= 300 ? 3 : (pts >= 100 ? 2 : 1));
        const levelBadges = [];
        for (let i = 1; i <= curLvl; i++) levelBadges.push(`N${i}`);
        return {
            id: s.id,
            nomReal: s.nomReal,
            nia: '108220' + (idx < 9 ? '0' : '') + (idx + 1),
            password: 'ies1234',
            pin: '1234',
            alies: '',
            classeId: s.classeId,
            grupId: s.grupId,
            avatar: s.avatar || 'robot-1',
            onboardingCompletat: false,
            punts: pts,
            punts_aules: pts,
            insignies: ['ESP_01', ...s.badges, ...levelBadges],
            mecaStats: { maxLevel: 0, records: {} }
        };
    }),

    // Classe AD (Professor: Alfonso)
    { 
        id: 's-a-01', nomReal: 'Carla Segarra Ramos', nia: '10821010', password: 'ies1234', pin: '1234', alies: 'CarlaNet', classeId: 'AD', grupId: '1A', avatar: 'rocket-1', onboardingCompletat: true, punts: 470,
        mecaStats: {
            maxLevel: 5,
            records: {
                'mec-1': { maxPpm: 41, bestPrecisio: 98, completions: 3 },
                'mec-2': { maxPpm: 38, bestPrecisio: 96, completions: 2 },
                'mec-3': { maxPpm: 35, bestPrecisio: 94, completions: 2 },
                'mec-4': { maxPpm: 33, bestPrecisio: 93, completions: 1 },
                'mec-5': { maxPpm: 30, bestPrecisio: 91, completions: 1 }
            }
        }
    },
    { 
        id: 's-d-01', nomReal: 'David Blasco Llorens', nia: '10821011', password: 'ies1234', pin: '1234', alies: 'DavidRAM', classeId: 'AD', grupId: '1D', avatar: 'dragon-1', onboardingCompletat: true, punts: 410,
        mecaStats: {
            maxLevel: 3,
            records: {
                'mec-1': { maxPpm: 36, bestPrecisio: 95, completions: 2 },
                'mec-2': { maxPpm: 33, bestPrecisio: 93, completions: 2 },
                'mec-3': { maxPpm: 30, bestPrecisio: 92, completions: 1 }
            }
        }
    }
];

// Funció auxiliar per a calcular el resum estadístic de mecanografia d'un alumne
function calculateMecaSummary(student) {
    if (!student || !student.mecaStats || !student.mecaStats.records) {
        return {
            maxLevel: 0,
            maxPpm: 0,
            avgPpm: 0,
            bestPrecisio: 0,
            avgPrecisio: 0,
            completedCount: 0
        };
    }
    const recs = Object.entries(student.mecaStats.records);
    if (recs.length === 0) {
        return {
            maxLevel: student.mecaStats.maxLevel || 0,
            maxPpm: 0,
            avgPpm: 0,
            bestPrecisio: 0,
            avgPrecisio: 0,
            completedCount: 0
        };
    }
    let maxPpm = 0;
    let sumPpm = 0;
    let bestPrecisio = 0;
    let sumPrecisio = 0;
    let maxLevel = student.mecaStats.maxLevel || 1;

    recs.forEach(([lId, r]) => {
        const ppm = r.maxPpm || 0;
        const prec = r.bestPrecisio || 0;
        if (ppm > maxPpm) maxPpm = ppm;
        if (prec > bestPrecisio) bestPrecisio = prec;
        sumPpm += ppm;
        sumPrecisio += prec;

        const num = parseInt(lId.replace('mec-', ''), 10);
        if (!isNaN(num) && num > maxLevel) maxLevel = num;
    });

    const avgPpm = Math.round(sumPpm / recs.length);
    const avgPrecisio = Math.round(sumPrecisio / recs.length);

    return {
        maxLevel,
        maxPpm,
        avgPpm,
        bestPrecisio,
        avgPrecisio,
        completedCount: recs.length
    };
}

    // -------------------------------------------------------------
    // 2. DADES DE MECANOGRAFIA (15 NIVELLS PROGRESSIUS)
    // -------------------------------------------------------------
// Curs progressiu de mecanografia estil AgileFingers per a 1r d'ESO (25 lliçons en 5 blocs de 5)
// Total pressupost XP del Gimnàs: Blocs 1-3 (15x15 = 225 XP) + Bloc 4 (5x25 = 125 XP) + Bloc 5 (5x30 = 150 XP) = 500 XP exactes
const MECANOGRAFIA_BLOCS = [
    { id: 1, nom: 'Bloc 1: Fila Guia', rang: [1, 5], color: 'amber', icona: '🖐️' },
    { id: 2, nom: 'Bloc 2: Fila Superior', rang: [6, 10], color: 'cyan', icona: '⬆️' },
    { id: 3, nom: 'Bloc 3: Fila Inferior', rang: [11, 15], color: 'emerald', icona: '⬇️' },
    { id: 4, nom: 'Bloc 4: Domini Tècnic', rang: [16, 20], color: 'purple', icona: '⚡' },
    { id: 5, nom: 'Bloc 5: Textos Reals', rang: [21, 25], color: 'rose', icona: '🏆' }
];

const MECANOGRAFIA_LESSONS = [
    // =========================================================================
    // BLOC 1: FILA GUIA (Lliçons 1 a 5 • 15 XP cadascuna = 75 XP)
    // =========================================================================
    {
        id: 'mec-1',
        bloc: 1,
        titol: 'Lliçó 1: Fila Guia — Índexs i Cors (F, J, D, K)',
        descripcio: 'Col·loca els índexs sobre la F i la J (notaràs el relleu amb els dits) i els dits del mig sobre la D i la K. Espai sempre amb el polze.',
        ditsGuia: 'f j d k',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'ff jj ff jj dd kk dd kk fj jf dk kd ff dd jj kk fj dk jf kd ff jj dd kk fj jf dk kd fff jjj ddd kkk fj dk jf kd ff jj dd kk',
            'fjdk dkjf fjdk dkjf fd jk df kj ffdd jjkk fjdk kdjf dfjk kjdf fjdk dkjf fff ddd jjj kkk fdjk kjdf fjdk dkjf dfkj jkdf fjdk',
            'fj dk jf kd fjdk kdjf fk dj kf jd fjd kdf jfk dkj ffjj ddkk fdkj jkdf fjdk dkjf fjfj dkdk jfjf kdkd fjdk dkjf fff jjj ddd kkk'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-2',
        bloc: 1,
        titol: 'Lliçó 2: Fila Guia — Anulars i Menuts (A, S, L, Ñ)',
        descripcio: 'Incorporem els anulars (S, L) i els menuts (A, Ñ). Mantín els dits relaxats sobre tota la fila guia sense alçar els canells.',
        ditsGuia: 'a s l ñ (+ f j d k)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'aa ss ll ññ aa ss ll ññ as sa lñ ñl asdf jklñ asdf jklñ aa ss dd ff jj kk ll ññ asdf jklñ fdsa ñlkj asdf jklñ as lñ sa ñl',
            'asdf jklñ fdsa ñlkj al sk dj fñ la ks jd ñf asdf jklñ sala fada dada faja lala sada fada sala falda asdf jklñ fdsa ñlkj sala',
            'fa da sa la fada sala falda dada faja safa lada fada la sala fa fada la falda de la sala asdf jklñ fada sala falda sada lada'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-3',
        bloc: 1,
        titol: 'Lliçó 3: Fila Guia — Centre (G, H)',
        descripcio: 'L\'índex esquerre s\'estira a la dreta per polsar la G i l\'índex dret s\'estira a l\'esquerra per a la H. Després tornen sempre a F i J.',
        ditsGuia: 'g h (amb els índexs)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'fg fg hj hj fg hj gf jh gh hg fgf jhj fg hj gh hg asdfg hjklñ asdfg hjklñ fg hj gf jh gh hg fgh jhg fg hj gh hg fgf jhj gh',
            'gas has hag faga haga gala hala fada sala gas gala faga haga salla falla falla salla gala hala gas fada sala halda falda gas',
            'la fada agafa la falda a la sala ha fallat la gala de gas la sala fa gas la fada ha agafat la falda asdfg hjklñ faga gala'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-4',
        bloc: 1,
        titol: 'Lliçó 4: Paraules i Ritme en la Fila Guia',
        descripcio: 'Consolidem tota la fila base amb combinacions rítmiques i paraules reals sense moure les mans de la posició de descans.',
        ditsGuia: 'a s d f g h j k l ñ',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'ala sal falda sala fada dada gas gala hala faga saga lada sada faja salla falla alda jada kalda salada fasada gagada halada',
            'la sala alta fa gala la fada agafa la falda salada a la sala ha fallat la faja de la fada la gala fa falla a la sala salada',
            'asdfg hjklñ gfdsa ñlkjh fada sala falda gas gala hala salla falla dada faja alda sal la sala de la fada fa una gala salada'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-5',
        bloc: 1,
        titol: 'Lliçó 5: Prova del Bloc 1 (Domini de Fila Guia)',
        descripcio: 'Supera les 3 fases finals de la fila guia amb una precisió mínima del 88% per tancar el Bloc 1.',
        ditsGuia: 'Prova Bloc 1 (a-ñ)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'asdfg hjklñ asdfg hjklñ fdsa ñlkj gfds hjkl af sd fg hj kl ñl as df gh jk lñ fada sala falda gas gala hala salla falla dada',
            'la fada de la sala agafa la falda salada i fa la gala a la sala ha fallat la faja de gas la sala fa falla fada gala sala gas',
            'fj dk sl añ gh fg hj df jk sa lñ asdfg hjklñ sala fada gas gala falda salla falla dada faja la fada agafa la falda a la sala'
        ],
        puntsPerSuperacio: 15
    },

    // =========================================================================
    // BLOC 2: FILA SUPERIOR (Lliçons 6 a 10 • 15 XP cadascuna = 75 XP)
    // =========================================================================
    {
        id: 'mec-6',
        bloc: 2,
        titol: 'Lliçó 6: Fila Superior — Nucli (E, I, R, U)',
        descripcio: 'Els dits pugen des de D/K (cap a E/I) i des de F/J (cap a R/U), i tornen de seguida a la fila guia.',
        ditsGuia: 'e i r u (+ fila guia)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'ded kik frf juj ded kik frf juj de ki fr ju ed ik rf uj derf juik redf kiuj ded kik frf juj er ui re iu de ki fr ju erui',
            'riu rei fer ser sur dur era ira fur lira fira fera seda ruda fuga guia fura gira dia riera ferida segura figura dura freda',
            'el rei fa una fira al riu la fada duu seda freda i una figura segura la fira dura dies al riu el rei llegeix la guia de seda'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-7',
        bloc: 2,
        titol: 'Lliçó 7: Fila Superior — Centre i Anulars (T, Y, W, O)',
        descripcio: 'Els índexs pugen a T i Y; els anulars a W i O. Busca suavitat i no mires el teclat quan polses la O.',
        ditsGuia: 't y w o',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'ftf jyj sws lol ftf jyj sws lol ft jy sw lo tf yj ws ol fty jyo swl olt ftf jyj sws lol tot sol oli toro foto moto got rot',
            'tot sol oli flor toro foto rosa porta torta forta roda dolsa fulla taula teulat estiu hivern estel fulla estrella torrent',
            'el sol surt fort sobre el teulat del hort la rosa roja decora la taula de fusta tot el poble surt a gaudir de la festa hui'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-8',
        bloc: 2,
        titol: 'Lliçó 8: Fila Superior — Extrems (Q, P)',
        descripcio: 'Els dits menuts pugen des de A cap a Q i des de Ñ cap a P. Mantín la resta dels dits quiets a la fila base.',
        ditsGuia: 'q p (+ fila superior)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'aqa ñpñ aqa ñpñ aq ñp qa pñ qwer tyui op po iu yt rewq aqa ñpñ qua que qui quo pa pe pi po pu pap pep pip pop pup que qui',
            'pa peu pi po pot pel per qui que qual quin quart pedra porta poble paper equip paquet patata pilota paret pregunta resposta',
            'el paquet petit porta paper per a tot el grup qui prepara la pilota per al partit de pati el poble te una porta de pedra alta'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-9',
        bloc: 2,
        titol: 'Lliçó 9: Paraules i Frases en Dos Files',
        descripcio: 'Encadenem paraules reals combinant tota la fila guia i tota la fila superior amb ritme constant.',
        ditsGuia: 'q w e r t y u i o p + fila guia',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'porta taula pedra pilota paper paquet equip pregunta resposta teulat finestra estel flor rosa aigua riu fusta fulla finestra',
            'el gat petit puja al teulat que regalima despres de la pluja forta la porta de pedra guarda el pati quiet del poble antic',
            'tots els equips preparen el paper i la guia per a la prova del taller hui aprenem a escriure rapid i sense mirar les tecles'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-10',
        bloc: 2,
        titol: 'Lliçó 10: Prova del Bloc 2 (Domini de 2 Files)',
        descripcio: 'Prova integradora de la fila guia i la fila superior completes. Consolida la memòria muscular dels dits.',
        ditsGuia: 'Prova Bloc 2 (2 files)',
        minPrecisio: 88,
        minPpm: 0,
        textos: [
            'qwer tyui op asdf ghjk lñ poiu ytre wq ñlkj hgfd sa qui prepara el paquet petit per al grup que estudia a la taula de fusta',
            'la fada porta aigua freda del riu fins a la porta de pedra on el rei escriu les preguntes i respostes de la gran prova anual',
            'si practiques cada dia deu minuts seguits els teus dits trobaran sols les tecles de les dos files superiors sense cap esforç'
        ],
        puntsPerSuperacio: 15
    },

    // =========================================================================
    // BLOC 3: FILA INFERIOR (Lliçons 11 a 15 • 15 XP cadascuna = 75 XP)
    // =========================================================================
    {
        id: 'mec-11',
        bloc: 3,
        titol: 'Lliçó 11: Fila Inferior — Centre (C, V, B, N, M)',
        descripcio: 'Els dits baixen des de la fila guia: C amb el cor esquerre, V i B amb l\'índex esquerre, N i M amb l\'índex dret.',
        ditsGuia: 'c v b n m',
        minPrecisio: 90,
        minPpm: 15,
        textos: [
            'dcd fvf fbf jnj jmj dcd fvf fbf jnj jmj cvb bvc nmn mnb cv bn vm cm vn bm fvf jnj fbf jmj dcd cvbnm mnbvc cv bn cm vn bm',
            'mar ma mare cami vent bosc barca banc blanc blau verd vermell nuvol montanya ventada canvi campiona caminada membrana nom',
            'el vent del mar mou la barca blanca vora la muntanya verda cada mati caminem pel bosc i mirem els nuvols blancs que passen'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-12',
        bloc: 3,
        titol: 'Lliçó 12: Fila Inferior — Extrems (Z, X)',
        descripcio: 'El dit menut esquerre baixa a la Z i l\'anular esquerre baixa a la X. Controla el moviment curt sense girar el braç.',
        ditsGuia: 'z x (+ fila inferior)',
        minPrecisio: 90,
        minPpm: 15,
        textos: [
            'aza sxs aza sxs az sx za xs zxcv bnm mnb vcxz aza sxs zona zero taxa examen exemple xemeneia caixa baix peix fluix dibuix',
            'zona zero examen text exemple xarxa xicotet xemeneia caixa baixa peix bruixa dibuix pinzell faixa coixi eixida reflex mixt',
            'el xiquet fa un dibuix molt bonic amb el pinzell blau abans de fer el text de examen sobre la xarxa i la zona del bosc mixt'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-13',
        bloc: 3,
        titol: 'Lliçó 13: Coma, Punt i Guió (, . -)',
        descripcio: 'El cor dret baixa a la coma (,), l\'anular dret al punt (.) i el menut dret al guió (-). Deixa sempre un espai després de coma o punt.',
        ditsGuia: ', . - (mà dreta)',
        minPrecisio: 90,
        minPpm: 15,
        textos: [
            'k,k l.l ñ-ñ k,k l.l ñ-ñ casa, taula, porta. gat, gos, peix. un-dos, tres-quatre. verd, blau, roig. dia, nit, sol, lluna.',
            'en classe fem faena en equip, ordenem les carpetes, guardem els documents i entreguem les tasques. aixi treballem molt be.',
            'primer obrim la sessio, busquem la carpeta de informatica, revisem el repte pas a pas i, en acabar, tanquem tot ben ordenat.'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-14',
        bloc: 3,
        titol: 'Lliçó 14: Teclat Complet (Totes les Lletres)',
        descripcio: 'Ja domines les tres files de lletres! Practica frases fluides en valencià integrant tot l\'alfabet.',
        ditsGuia: 'Totes les lletres (a-z)',
        minPrecisio: 90,
        minPpm: 15,
        textos: [
            'cada mati entrem al taller de informatica amb ganes de aprendre coses noves, compartir idees i ajudar els nostres companys.',
            'quan escrius amb els deu dits sense mirar les tecles, guanyes velocitat, evites errors i pots centrar la ment en el contingut.',
            'el nostre institut prepara activitats digitals per a millorar la comunicacio, la creativitat i el treball cooperatiu en aula.'
        ],
        puntsPerSuperacio: 15
    },
    {
        id: 'mec-15',
        bloc: 3,
        titol: 'Lliçó 15: Prova del Bloc 3 (Mecanògraf Bronze 🥉)',
        descripcio: 'Supera esta prova global de les 3 files de lletres (≥ 90% precisió i ≥ 15 PPM) per desbloquejar automàticament la insígnia Mecanògraf Bronze!',
        ditsGuia: 'Prova Blocs 1-3 (Bronze)',
        minPrecisio: 90,
        minPpm: 15,
        textos: [
            'escriure be a ordinador es una habilitat molt util per a tot el curs, per a fer treballs nets i per a estalviar molt de temps.',
            'mantenir esquena recta, peus a terra i dits suaus sobre la fila guia ajuda a treballar millor i evita cansament en les mans.',
            'si completes esta tercera fase amb bona precisio i bon ritme, hauras dominat totes les lletres del teclat i aconseguiras el bronze.'
        ],
        puntsPerSuperacio: 15
    },

    // =========================================================================
    // BLOC 4: DOMINI TÈCNIC (Lliçons 16 a 20 • 25 XP cadascuna = 125 XP)
    // =========================================================================
    {
        id: 'mec-16',
        bloc: 4,
        titol: 'Lliçó 16: Majúscules amb Shift (Mà Contrària)',
        descripcio: 'Polsa sempre la tecla Shift (Majús) amb el dit menut de la mà contrària a la lletra que vols posar en majúscula.',
        ditsGuia: '⇧ Shift Esquerre / Dret',
        minPrecisio: 90,
        minPpm: 18,
        textos: [
            'Asdf Jklñ Roma Paris Londres Madrid Valencia Castello Alacant Europa Africa Asia America IES Benigaslo La Vall d Uixo.',
            'Joan, Maria, Marc, Paula, Alex i Carla estudien a Primer ESO en el Taller de Relacions Digitals Responsables del institut.',
            'Dilluns, Dimarts, Dimecres, Dijous i Divendres practiquem mecanografia, Word, PowerPoint, OneDrive, Outlook i Aules a classe.'
        ],
        puntsPerSuperacio: 25
    },
    {
        id: 'mec-17',
        bloc: 4,
        titol: 'Lliçó 17: Accents i Caràcters Valencians (À, È, É, Í, Ò, Ó, Ú, Ç, L·L)',
        descripcio: 'Polsa primer la tecla de l\'accent (obert o tancat) i després la vocal. Practica també la Ç i el punt volat (Shift + 3).',
        ditsGuia: 'à è é í ò ó ú ç ·',
        minPrecisio: 90,
        minPpm: 18,
        textos: [
            'façana plaça lliçó cançó força braç traç balança comerç esforç adreça esperança dolç feliç avançar començar llançar pinça.',
            'instal·lació col·lecció pel·lícula il·lusió til·la col·legi cel·la paral·lel intel·ligent excel·lent novel·la goril·la.',
            'Demà farem una sessió pràctica de ciència, informàtica i memòria digital a la plaça del col·legi amb molta il·lusió i esforç.'
        ],
        puntsPerSuperacio: 25
    },
    {
        id: 'mec-18',
        bloc: 4,
        titol: 'Lliçó 18: Signes de Puntuació i Símbols (., : ; ? ! " \' ())',
        descripcio: 'Domina interrogants, exclamacions, dos punts, cometes i parèntesis per escriure textos impecables.',
        ditsGuia: ': ; ? ! " \' ( )',
        minPrecisio: 90,
        minPpm: 18,
        textos: [
            'Hola, què tal? Molt bé! I tu? Recorda: "la pràctica fa el mestre". Punt i seguit; punt i a part: dos punts i cometes.',
            'Atenció! Has guardat el document a OneDrive (carpeta Informàtica)? Sí, ja l\'he pujat a Aules abans d\'acabar la classe!',
            'Tres regles d\'or a Internet: respecte (netiqueta), privacitat (mai dades personals) i criteri propi. Ho tens clar? Genial!'
        ],
        puntsPerSuperacio: 25
    },
    {
        id: 'mec-19',
        bloc: 4,
        titol: 'Lliçó 19: Fila Numèrica (1 2 3 4 5 6 7 8 9 0)',
        descripcio: 'Estira els dits cap a la fila superior de números i torna sempre a la fila guia per no perdre la referència.',
        ditsGuia: '1 2 3 4 5 6 7 8 9 0',
        minPrecisio: 90,
        minPpm: 18,
        textos: [
            '12345 67890 10 20 30 40 50 60 70 80 90 100 2026 2027 1945 12600 09:30 14:15 18:45 1 2 3 4 5 6 7 8 9 0 98765 43210.',
            'L\'ordinador de l\'aula té 16 GB de memòria RAM, un disc SSD de 512 GB, 6 ports USB i una pantalla de 24 polzades a 60 Hz.',
            'El curs 2026-2027 té 5 blocs, 12 nivells fins a 3300 XP, 28 tasques oficials i 25 lliçons progressives de mecanografia.'
        ],
        puntsPerSuperacio: 25
    },
    {
        id: 'mec-20',
        bloc: 4,
        titol: 'Lliçó 20: Prova del Bloc 4 (Mecanògraf Plata 🥈)',
        descripcio: 'Combina majúscules, accents valencians, puntuació i números (≥ 90% precisió i ≥ 18 PPM) per guanyar la insígnia Mecanògraf Plata!',
        ditsGuia: 'Prova Bloc 4 (Plata)',
        minPrecisio: 90,
        minPpm: 18,
        textos: [
            'A l\'IES Benigasló (La Vall d\'Uixó, 12600), l\'alumnat de 1r d\'ESO treballa la competència digital amb il·lusió i responsabilitat.',
            'Recorda: "una bona organització al núvol (OneDrive) estalvia temps!". Crea 1 carpeta per curs i 10 subcarpetes per assignatura.',
            'Has completat 20 lliçons! Amb precisió del 90% o superior i bon ritme, ja domines accents, majúscules, signes i números al 100%.'
        ],
        puntsPerSuperacio: 25
    },

    // =========================================================================
    // BLOC 5: DOMINI REAL I VELOCITAT (Lliçons 21 a 25 • 30 XP cadascuna = 150 XP)
    // =========================================================================
    {
        id: 'mec-21',
        bloc: 5,
        titol: 'Lliçó 21: Vocabulari Informàtic — Hardware i Software',
        descripcio: 'Practica velocitat i precisió amb el vocabulari tècnic del Bloc 2 (Dispositius Digitals).',
        ditsGuia: 'Maquinari i Programari',
        minPrecisio: 92,
        minPpm: 22,
        textos: [
            'El maquinari (hardware) és la part física de l\'ordinador: placa base, microprocessador, memòria RAM, disc dur SSD i perifèrics.',
            'Els perifèrics es classifiquen en entrada (teclat, ratolí, micròfon), eixida (monitor, altaveus, impressora) i mixtes (pantalla tàctil).',
            'El programari (software) inclou el sistema operatiu (Windows, LliureX, macOS, Android) i les aplicacions que usem cada dia.'
        ],
        puntsPerSuperacio: 30
    },
    {
        id: 'mec-22',
        bloc: 5,
        titol: 'Lliçó 22: Ciberseguretat, Xarxes i Contrasenyes',
        descripcio: 'Entrena combinacions exigents de seguretat digital, adreces IP i claus robustes.',
        ditsGuia: 'Xarxes i Seguretat',
        minPrecisio: 92,
        minPpm: 22,
        textos: [
            'Una adreça IP (com 192.168.1.1) identifica cada dispositiu dins d\'una xarxa local o a Internet per enviar i rebre dades.',
            'Per crear una contrasenya segura, combina mínim 8 caràcters amb majúscules, minúscules, números i símbols: Ex_2026!Segur.',
            'No compartisques mai la teua clau ni dades personals (adreça, telèfon o fotos privades) en xarxes públiques o desconegudes.'
        ],
        puntsPerSuperacio: 30
    },
    {
        id: 'mec-23',
        bloc: 5,
        titol: 'Lliçó 23: Ciutadania Digital, Petjada i Netiqueta',
        descripcio: 'Textos reals del Bloc 1 sobre identitat digital, respecte a la xarxa i hàbits saludables.',
        ditsGuia: 'Ciutadania Digital',
        minPrecisio: 92,
        minPpm: 22,
        textos: [
            'La petjada digital és el rastre que deixem cada vegada que publiquem una foto, comentem en una xarxa o busquem a Internet.',
            'La netiqueta consisteix en les normes de bona educació i respecte en línia: empatia, tolerància i demanar permís abans de pujar fotos.',
            'Cuidar l\'ergonomia a l\'aula (pantalla a l\'altura dels ulls, esquena recta i pauses visuals) protegeix la nostra salut diària.'
        ],
        puntsPerSuperacio: 30
    },
    {
        id: 'mec-24',
        bloc: 5,
        titol: 'Lliçó 24: Adreces Web, Correus i Símbols Digitals (@ / _ -)',
        descripcio: 'Domina caràcters habituals del món TIC: adreces web, correus educatius, rutes de carpetes i etiquetes.',
        ditsGuia: '@ / : _ - < >',
        minPrecisio: 92,
        minPpm: 22,
        textos: [
            'El correu educatiu oficial té el format nom@alu.edu.gva.es i serveix per accedir a Outlook, OneDrive, Word i Aules.',
            'Navega sempre per webs segures amb el protocol https:// (cadenat actiu), com https://portal.edu.gva.es/aules/ o https://code.org.',
            'Organitza els arxius amb noms clars: OneDrive/2026-2027/Informatica/B2R1_Dispositius_Digitals.docx (sense espais rars).'
        ],
        puntsPerSuperacio: 30
    },
    {
        id: 'mec-25',
        bloc: 5,
        titol: 'Lliçó 25: Prova Final d\'Or — Mestre del Teclat (🏆 +1 🪙)',
        descripcio: 'Supera els 3 paràgrafs finals amb ≥ 92% de precisió i ≥ 22 PPM per completar el 100% del Gimnàs i guanyar la insígnia Mestre del Teclat + 1 CiberCoin!',
        ditsGuia: 'Prova Final d\'Or (25/25)',
        minPrecisio: 92,
        minPpm: 22,
        textos: [
            'La informàtica és la ciència que estudia el tractament automàtic de la informació mitjançant ordinadors. Escriure al teclat amb soltesa i sense mirar les tecles et permet expressar les idees més ràpid i treballar millor en qualsevol assignatura.',
            'Al llarg del Taller de Relacions Digitals Responsables has aprés a gestionar la teua identitat digital, organitzar carpetes a OneDrive, conéixer el maquinari i programari, buscar informació fiable i crear presentacions professionals.',
            'Recorda sempre protegir la teua privacitat, tractar amb respecte tothom a la xarxa i cuidar el material informàtic de l\'aula. Enhorabona per completar les 25 lliçons del Gimnàs i convertir-te en un autèntic Mestre del Teclat!'
        ],
        puntsPerSuperacio: 30
    }
];

    // -------------------------------------------------------------
    // 3. CONTINGUTS DIDÀCTICS (CURRÍCULUM DOGV I IES BENIGASLÓ)
    // -------------------------------------------------------------
// Dades i continguts didàctics per a Taller de Relacions Digitals Responsables (1r ESO)
// Basat directament en el currículum del DOGV i els materials de classe de l'IES Benigasló

const BLOCS = [
    {
        id: 'B1',
        numero: 1,
        titol: 'Identitat Digital',
        subtitol: 'La teua empremta a la xarxa, privadesa i influencers',
        icon: '🛡️',
        color: 'from-amber-500 to-orange-600',
        reptes: [
            {
                id: 'B1_R0',
                numero: 0,
                titol: 'Tour Virtual: Benvinguts a la Plataforma TIC',
                descripcio: 'Fes un recorregut guiat per aprendre com funciona la nova web: el teu perfil, els 12 nivells, la vitrina d\'insígnies, el rànquing i el gimnàs de mecanografia.',
                punts: 25,
                tipus: 'tour_virtual',
                passosTour: [
                    {
                        pas: 1,
                        titol: 'La Barra Superior (Navbar), Privadesa i el Teu Rang',
                        icon: '👑',
                        color: 'from-blue-600 to-indigo-600',
                        desc: 'La barra superior sempre t\'acompanya i s\'organitza d\'esquerra a dreta: a l\'esquerra el botó «Arrere» (quan estàs dins d\'un apartat) i el Logotip ⚡; al centre els 5 enllaços directes en 1 única paraula (🗺️ Reptes, ⌨️ Gimnàs, 🏆 Rànquing, 🏅 Vitrina, 🪙 Tenda); i a la dreta el control de So 🔊 i el teu Perfil. Al Perfil tens el teu Avatar, el teu Emblema de Nivell (N1 a N12), la teua ⭐ Insígnia Destacada, el teu Àlies protegit amb el teu Grup (mai el teu nom real!), el saldo de 🪙 CiberCoins, la barra de punts XP i els punts que et falten per a pujar de nivell.'
                    },
                    {
                        pas: 2,
                        titol: 'El Tauler de Reptes, el Panell de Tasques (28) i Navegació per Blocs',
                        icon: '🚀',
                        color: 'from-indigo-600 to-purple-600',
                        desc: 'S\'accedeix clicant a «🗺️ Reptes» o al logotip ⚡. A dalt de tot tens el botó d\'Acció Ràpida («🚀 Començar el Repte de hui ➔») per anar directe a la tasca de classe. Just a sota trobaràs el nou «📋 Panell de Seguiment de Tasques Curriculars (28 caselles)»: un indicador estil Aules on veuràs en verd amb ✓ cada tasca superada, en roig amb ✗ les tasques passades que no has aconseguit, i en blau les pendents de pròximes sessions, junt amb el teu percentatge. A més, pots explorar el temari mitjançant les pestanyes dels 5 Blocs (Identitat, Dispositius, Buscadors, Presentacions i Programació) per a consultar tasques i quin és el Bloc Actiu.'
                    },
                    {
                        pas: 3,
                        titol: 'La Vitrina d\'Insígnies i la Medalla Destacada ⭐',
                        icon: '🏆',
                        color: 'from-amber-500 to-orange-600',
                        desc: 'Pots anar a la Vitrina en qualsevol moment clicant a «🏅 Vitrina» a la barra o polsant sobre el teu emblema de nivell/estrela. Ací tens el teu àlbum amb les 60 medalles col·leccionables del curs amb aures de colors segons el mèrit. A més, a qualsevol insígnia que hages aconseguit pots fer clic al botó «⭐ Destacar» per a triar quina vols lluir públicament a la barra superior i al Rànquing davant de tota la classe!'
                    },
                    {
                        pas: 4,
                        titol: 'El Rànquing de l\'Aula i els Filtres de Busca',
                        icon: '🥇',
                        color: 'from-emerald-500 to-teal-600',
                        desc: 'Entrant des de «🏆 Rànquing» pots consultar el podi d\'honor i els punts de tota la classe. Tant a la Vitrina com al Rànquing disposes de filtres avançats: a la Vitrina pots filtrar per «Meues», «Nivells N1-N12», «Blocs i PRO», «Curriculars» o «Especials/Podi»; i al Rànquing pots alternar entre la visió Global de 1r d\'ESO, la teua Classe (BCE, FG, AD) o el teu Grup específic.'
                    },
                    {
                        pas: 5,
                        titol: 'El Gimnàs de Mecanografia (Pròximament disponible ⌨️)',
                        icon: '⌨️',
                        color: 'from-fuchsia-600 to-pink-600',
                        desc: 'S\'accedirà des de «⌨️ Gimnàs». NORMA D\'OR D\'AULA: El Gimnàs és una activitat d\'ampliació i atenció a la diversitat EXCLUSIVA per a qui ja ha completat totes les tasques i reptes del dia! Consta de 25 lliçons progressives en 5 blocs de 5 (amb 3 fases per lliçó, precisió mínima i insígnies automàtiques de Bronze, Plata i Or + 1 CiberCoin).'
                    },
                    {
                        pas: 6,
                        titol: 'La Tenda de Recompenses (🪙 Tenda) i les Monedes Digitals',
                        icon: '🪙',
                        color: 'from-yellow-500 to-amber-600',
                        desc: 'S\'accedeix clicant a «🪙 Tenda» a la barra superior o polsant sobre el teu comptador de monedes. A la Tenda trobaràs el teu saldo de Monedes Digitals (CiberCoins), guanyades per superar Blocs PRO (9+ a Aules), guanyar Kahoots, aconseguir els 3 últims nivells de rang (N10 a N12), reptes especials i bounties, o assolir el Trofeu Platí. A la tenda pots bescanviar-les per privilegis d\'aula (com triar lloc, pack de 6 avatars exclusius, parella de treball, +1 punt en una pràctica o triar tema de Kahoot). PRINCIPI SAGRAT: Les monedes mai resten punts XP ni fan baixar de rang!'
                    },
                    {
                        pas: 7,
                        titol: 'Convivència Digital i Insígnies d\'Atenció (🔴 Reglament d\'Aula)',
                        icon: '🛡️',
                        color: 'from-rose-600 to-red-700',
                        desc: 'Al peu de la teua Vitrina pots consultar sempre el Reglament de Convivència. Hi ha 4 insígnies PROGRESSIVES (El Pesat, Fora de Joc, Trencacables i Mòbilmaníac): cada vegada que se\'t crida l\'atenció sumes 1 avís (1/5…5/5) i perds -10 XP (o -20 XP amb el mòbil); si arribes a 5/5 reps la insígnia i queda bloquejada al Rànquing 14 dies! També hi ha 4 insígnies DIRECTES: Absent, Escapista i El Fotocòpia (-50 XP i bloqueig 7 dies) i El Troll per faltes greus (-100 XP i queda bloquejada al Rànquing TOT EL CURS!).'
                    }
                ],
                quizTour: [
                    {
                        pregunta: 'Com pots mostrar la teua insígnia favorita a tota la classe al Rànquing i a la barra superior?',
                        opcions: [
                            { text: 'Demanant-li-ho per escrit al director de l\'institut.', correcta: false, explicacio: 'No cal! Pots fer-ho tu mateix directament des de la teua Vitrina d\'Insígnies.' },
                            { text: 'Entrant a la Vitrina d\'Insígnies i fent clic al botó «⭐ Destacar» de la meua medalla.', correcta: true, explicacio: 'Exacte! L\'alumnat pot triar en qualsevol moment quina medalla vol mostrar públicament.' },
                            { text: 'No es pot fer, les insígnies són secretes i ningú les pot veure.', correcta: false, explicacio: 'Fals: la insígnia destacada és pública i visible per a tota la classe.' }
                        ]
                    },
                    {
                        pregunta: 'Com pots saber quines de les 28 tasques curriculars tens pendents i quines tens superades a la teua pàgina principal?',
                        opcions: [
                            { text: 'Preguntant a secretaria cada matí abans d\'entrar a classe.', correcta: false, explicacio: 'No cal! La pròpia plataforma web t\'ho mostra actualitzat a la pàgina principal.' },
                            { text: 'No es pot saber, les tasques són secretes.', correcta: false, explicacio: 'Fals: disposes d\'una barra amb les 28 caselles oficials del curs.' },
                            { text: 'Al Panell de Seguiment de Tasques: les verdes amb ✓ són superades, les roges amb ✗ són tasques passades no aconseguides i les blaves pendents; en passar el ratolí veig el nom i detalls.', correcta: true, explicacio: 'Exacte! És una barra interactiva estil Aules que et mostra el progrés en temps real amb el codi de colors oficial.' }
                        ]
                    },
                    {
                        pregunta: 'Com pots accedir a la nova Tenda de Recompenses Digitals i consultar el teu saldo de CiberCoins?',
                        opcions: [
                            { text: 'Clicant sobre l\'enllaç «🪙 Tenda» a la barra superior de navegació o polsant sobre el meu comptador de monedes al perfil.', correcta: true, explicacio: 'Molt bé! Està accessible amb un sol clic des del menú superior per a consultar les teues monedes i el catàleg en preparació.' },
                            { text: 'Anant a una botiga del carrer a comprar amb diners reals.', correcta: false, explicacio: 'Totalment fals: la plataforma és 100% educativa, gratuïta i només usa monedes fictícies de classe.' },
                            { text: 'No existeix cap tenda a la web.', correcta: false, explicacio: 'Fals: la Tenda té el seu apartat oficial al menú superior.' }
                        ]
                    },
                    {
                        pregunta: 'Com es puja de nivell a la plataforma (des de N1 fins a N12 Llegenda Digital)?',
                        opcions: [
                            { text: 'Esperant que passe el temps sense fer res.', correcta: false, explicacio: 'Els punts es guanyen amb l\'esforç i les tasques de classe!' },
                            { text: 'Sumant punts XP completant reptes a la web, entregant tasques a Aules i superant nivells de mecanografia.', correcta: true, explicacio: 'Molt bé! Cada activitat oficial i repte et suma punts XP que et fan pujar automàticament d\'escala.' },
                            { text: 'Pagant diners reals o comprant monedes.', correcta: false, explicacio: 'Totalment fals: la plataforma és 100% educativa i gratuïta.' }
                        ]
                    },
                    {
                        pregunta: 'Quan arribes a l\'aula d\'informàtica, quina és la forma més ràpida de començar la faena sense perdre temps?',
                        opcions: [
                            { text: 'Obrir 10 pestanyes de jocs i vídeos de YouTube.', correcta: false, explicacio: 'Recorda les normes de l\'aula: venim a aprofitar el temps i aprendre!' },
                            { text: 'Esperar que el professor vinga al teu ordinador a obrir-te la tasca.', correcta: false, explicacio: 'Pots ser autònom i entrar amb un sol clic des del Tauler.' },
                            { text: 'Polsar el botó destacat d\'Acció Ràpida que apareix a la part superior del Tauler («Començar el Repte de hui»).', correcta: true, explicacio: 'Molt bé! Amb 1 sol clic entres directament al treball de la sessió.' }
                        ]
                    },
                    {
                        pregunta: 'Quan està permés utilitzar el Gimnàs de Mecanografia a les classes?',
                        opcions: [
                            { text: 'En qualsevol moment, encara que no tingues el repte de classe entregat.', correcta: false, explicacio: 'No! La tasca del dia sempre és la prioritat absoluta.' },
                            { text: 'Només quan ja has acabat totes les tasques i reptes del dia indicats pel professor.', correcta: true, explicacio: 'Molt bé! És una eina de pràctica per quan s\'ha complert la faena de la sessió.' },
                            { text: 'Està prohibit tot el curs per a tothom.', correcta: false, explicacio: 'Fals: està permés per a practicar i sumar XP en acabar!' }
                        ]
                    },
                    {
                        pregunta: 'Què passarà amb el teu Nivell/Rang i els teus punts XP si en el futur gastes Monedes Digitals en un privilegi?',
                        opcions: [
                            { text: 'Mai es restaran els teus punts XP ni baixaràs de rang: les monedes van en un saldo paral·lel!', correcta: true, explicacio: 'Exacte! El teu rang i veterania són intocables.' },
                            { text: 'Tornaràs al Nivell 1 Apagat i perdràs totes les medalles.', correcta: false, explicacio: 'Totalment fals: les monedes no toquen mai el teu nivell d\'experiència.' },
                            { text: 'Et posaran un expedient disciplinari.', correcta: false, explicacio: 'No! Les monedes són una recompensa voluntària per la bona convivència.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_R1',
                numero: 1,
                titol: 'Empremta Digital i Privadesa',
                descripcio: 'Comprendre què deixem a internet quan naveguem i com protegir les nostres dades personals.',
                punts: 50,
                tipus: 'concepte_i_test',
                teoria: {
                    resum: 'Tot el que fem a internet (busques, likes, fotos que pugem, comentaris) deixa un rastre conegut com a EMPREMTA DIGITAL. Esta empremta és pràcticament permanent i pot influir en la nostra reputació futura.',
                    puntsClau: [
                        'No compartisques mai adreces, telèfons ni dades personals amb desconeguts.',
                        'Una contrasenya segura ha de tindre més de 8 caràcters, majúscules, minúscules, números i símbols.',
                        'El que puges a les xarxes socials deixa de ser 100% teu; qualsevol pot fer una captura.'
                    ]
                },
                activitats: [
                    {
                        tipus: 'trie_segur',
                        pregunta: 'Indica quina d\'estes tres accions és SEGURA en l\'ús de les xarxes socials:',
                        opcions: [
                            { text: 'Pujar una foto dels teus bitllets d\'avió on es veu el teu nom i dates de viatge.', correcta: false, explicacio: 'Molt perillós! Mostra quan estarà ta casa buida i les teues dades personals.' },
                            { text: 'Acceptar la sol·licitud d\'amistat d\'un compte desconegut que té la foto del teu joc favorit.', correcta: false, explicacio: 'Pots ser víctima de frau o perfils falsos.' },
                            { text: 'Configurar el teu perfil en mode PRIVAT perquè només amics reals puguen veure el que publiques.', correcta: true, explicacio: 'Molt bé! Mantindre el perfil privat et dona control sobre la teua intimitat.' }
                        ]
                    },
                    {
                        tipus: 'verificacio_contrasenya',
                        pregunta: 'Quina d\'estes contrasenyes ofereix la màxima seguretat?',
                        opcions: [
                            { text: '12345678', correcta: false, explicacio: 'És una de les contrasenyes més usades i es desxifra en menys d\'un segon.' },
                            { text: 'elmeugosfeliç', correcta: false, explicacio: 'Encara que té caràcters especials, utilitza paraules de diccionari fàcils d\'endevinar.' },
                            { text: 'R3l@ci0ns_2026!', correcta: true, explicacio: 'Excel·lent! Combina majúscules, minúscules, números, símbols i té bona llargària.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_FINAL',
                numero: '★',
                titol: 'Escape Room: Gran Repàs B1 i El Pont al Bloc 2',
                descripcio: 'Missió especial de 4 fases desbloquejables: desxifra la sopa de lletres del Bloc 1, domina OneDrive i Word, classifica HW vs SW i supera el gran test final!',
                punts: 50,
                tipus: 'escape_room',
                fases: [
                    {
                        fase: 1,
                        titol: 'Fase 1: El Desxifrador Digital (Sopa de Lletres)',
                        icon: '🧩',
                        descripcio: 'Llig les definicions oficials del Bloc 1 i troba les 6 paraules amagades a la sopa de lletres interactiva per obrir la següent fase:',
                        paraules: [
                            { paraula: 'NETIQUETA', pista: 'Normes de cortesia, respecte i bona convivència quan interactuem a internet.' },
                            { paraula: 'AVATAR', pista: 'Imatge o personatge gràfic que triem per a representar-nos protegint la foto real.' },
                            { paraula: 'ONEDRIVE', pista: 'Servei al núvol de Microsoft on guardem ordenades les nostres carpetes i treballs.' },
                            { paraula: 'OUTLOOK', pista: 'Aplicació oficial per a consultar el nostre correu escolar (@alu.edu.gva.es).' },
                            { paraula: 'AULES', pista: 'Plataforma educativa de la Comunitat Valenciana on pengem les tasques i rebem notes.' },
                            { paraula: 'ALIES', pista: 'Nom inventat o sobrenom que utilitzem a la xarxa per protegir el nostre nom legal.' }
                        ],
                        // Graella de 10x10 amb les 6 paraules col·locades
                        graella: [
                            ['N', 'E', 'T', 'I', 'Q', 'U', 'E', 'T', 'A', 'S'],
                            ['O', 'X', 'P', 'W', 'M', 'R', 'K', 'L', 'U', 'B'],
                            ['U', 'F', 'A', 'V', 'A', 'T', 'A', 'R', 'C', 'V'],
                            ['T', 'P', 'R', 'O', 'Y', 'U', 'T', 'J', 'O', 'E'],
                            ['L', 'B', 'Z', 'A', 'U', 'L', 'E', 'S', 'N', 'D'],
                            ['O', 'Z', 'C', 'I', 'T', 'A', 'C', 'A', 'E', 'P'],
                            ['O', 'G', 'H', 'A', 'L', 'I', 'E', 'S', 'D', 'M'],
                            ['K', 'W', 'Q', 'F', 'O', 'R', 'M', 'S', 'R', 'R'],
                            ['T', 'O', 'N', 'E', 'D', 'R', 'I', 'V', 'E', 'Z'],
                            ['X', 'A', 'L', 'U', 'M', 'N', 'E', 'T', 'I', 'C']
                        ]
                    },
                    {
                        fase: 2,
                        titol: 'Fase 2: El Protocol de Treball al Núvol (OneDrive i Word)',
                        icon: '📁',
                        descripcio: 'Demostra que saps organitzar els teus fitxers al núvol, moure\'t pels menús de Word i utilitzar les dreceres de teclat:',
                        arbreCarpetes: {
                            titol: '1. Reconstruïx l\'Arbre de Carpetes Perfecte a OneDrive',
                            instruccions: 'Clica sobre els elements en l\'ordre correcte (des de l\'arrel del núvol fins al fitxer de treball):',
                            elementsMesclats: [
                                { id: 'fitxer', text: '📄 B1A5_HorariDigital.docx', ordre: 4 },
                                { id: 'arrel', text: '☁️ El meu OneDrive (@alu.edu.gva.es)', ordre: 1 },
                                { id: 'materia', text: '📂 Informàtica (Relacions Digitals)', ordre: 3 },
                                { id: 'curs', text: '📁 Curs 2026-2027', ordre: 2 }
                            ]
                        },
                        menusWord: {
                            titol: '2. En quin Menú de Word trobem cada eina?',
                            instruccions: 'Indica a quina pestanya principal de Word hem d\'anar per a cadascuna d\'estes accions:',
                            preguntes: [
                                {
                                    accio: 'Afegir una Taula per a fer l\'horari de classe de la setmana:',
                                    opcions: ['Pestanya «Inserir»', 'Pestanya «Inici»', 'Pestanya «Vista»'],
                                    correcta: 0
                                },
                                {
                                    accio: 'Canviar la font a Arial, augmentar la mida a 14 i posar Negreta:',
                                    opcions: ['Pestanya «Revisió»', 'Pestanya «Inici»', 'Pestanya «Dibuix»'],
                                    correcta: 1
                                },
                                {
                                    accio: 'Afegir una Imatge o foto guardada a l\'ordinador:',
                                    opcions: ['Pestanya «Inserir»', 'Pestanya «Arxiu»', 'Pestanya «Disseny»'],
                                    correcta: 0
                                },
                                {
                                    accio: 'Canviar el color de les lletres del títol a blau fosc:',
                                    opcions: ['Pestanya «Inserir»', 'Pestanya «Inici»', 'Pestanya «Format»'],
                                    correcta: 1
                                },
                                {
                                    accio: 'Afegir un Salt de Pàgina per a passar a la fulla següent de forma neta:',
                                    opcions: ['Pestanya «Inserir»', 'Pestanya «Ajuda»', 'Pestanya «Inici»'],
                                    correcta: 0
                                }
                            ]
                        },
                        dreceresTeclat: {
                            titol: '3. Dreceres de Teclat Imprescindibles',
                            instruccions: 'Emparella cada combinació de tecles ràpida amb la seua funció:',
                            parelles: [
                                { drecera: 'Ctrl + C', funcio: 'Copiar el text o imatge seleccionat' },
                                { drecera: 'Ctrl + V', funcio: 'Apegar / Pegar allò que hem copiat' },
                                { drecera: 'Ctrl + Z', funcio: 'Desfer l\'última acció si m\'equivoque' },
                                { drecera: 'Ctrl + X', funcio: 'Tallar (llevar d\'un lloc per a moure\'l a un altre)' }
                            ]
                        },
                        bonesPractiques: {
                            titol: '4. Seguretat i Noms de Fitxer',
                            pregunta: 'Quin d\'estos noms és el recomanat per a entregar la tasca 5 a Aules sense confondre el professor ni perdre el document?',
                            opcions: [
                                { text: 'B1_A5_Horari_MarcPerez.docx', correcta: true, explicacio: 'Molt bé! Té el codi de la tasca, el contingut i el nom de l\'estudiant.' },
                                { text: 'documento1 (3) (1).docx', correcta: false, explicacio: 'Un nom caòtic que no diu qui eres ni de què és el treball.' },
                                { text: 'horari.docx', correcta: false, explicacio: 'Massa genèric; si tots envien «horari.docx», el professor no sap de qui és cadascun!' }
                            ]
                        }
                    },
                    {
                        fase: 3,
                        titol: 'Fase 3: El Gran Classificador (Pont al Bloc 2)',
                        icon: '⚡',
                        descripcio: 'Demostra que ja estàs a punt per al Bloc 2: classifica Hardware vs Software, Sistemes Operatius vs Apps, i Perifèrics d\'Entrada, Eixida i Mixtes:',
                        classificadorHW_SW: {
                            titol: '1. Hardware (Part Física Tangible) vs Software (Programes i Lògica)',
                            categories: ['Hardware (Físic)', 'Software (Programes)'],
                            elements: [
                                { nom: 'Navegador Web (Edge / Chrome)', cat: 'Software (Programes)' },
                                { nom: 'Microprocessador (CPU)', cat: 'Hardware (Físic)' },
                                { nom: 'Memòria RAM', cat: 'Hardware (Físic)' },
                                { nom: 'Sistema Operatiu LliureX', cat: 'Software (Programes)' },
                                { nom: 'Ratolí òptic', cat: 'Hardware (Físic)' },
                                { nom: 'Disc dur sòlid (SSD)', cat: 'Hardware (Físic)' },
                                { nom: 'Microsoft Word', cat: 'Software (Programes)' },
                                { nom: 'Monitor / Pantalla', cat: 'Hardware (Físic)' }
                            ]
                        },
                        classificadorSSOO_Apps: {
                            titol: '2. Sistemes Operatius (La Base) vs Aplicacions (Eines Concretes)',
                            categories: ['Sistema Operatiu (SSOO)', 'Aplicació (App)'],
                            elements: [
                                { nom: 'Spotify (Música en streaming)', cat: 'Aplicació (App)' },
                                { nom: 'LliureX (Linux de la Generalitat)', cat: 'Sistema Operatiu (SSOO)' },
                                { nom: 'Windows 11 (Microsoft)', cat: 'Sistema Operatiu (SSOO)' },
                                { nom: 'Microsoft Teams', cat: 'Aplicació (App)' },
                                { nom: 'Videojoc Minecraft', cat: 'Aplicació (App)' },
                                { nom: 'Android (Google per a mòbils)', cat: 'Sistema Operatiu (SSOO)' },
                                { nom: 'iOS (Apple per a iPhone)', cat: 'Sistema Operatiu (SSOO)' },
                                { nom: 'Calculadora de l\'ordinador', cat: 'Aplicació (App)' }
                            ]
                        },
                        classificadorPeriferics: {
                            titol: '3. Perifèrics: Entrada (📥), Eixida (📤) i Mixtes (🔄)',
                            categories: ['Entrada', 'Eixida', 'Mixtes'],
                            elements: [
                                { nom: '⌨️ Teclat d\'ordinador', cat: 'Entrada', desc: 'Introdueix caràcters i ordres al sistema' },
                                { nom: '🔊 Altaveus de so', cat: 'Eixida', desc: 'Reprodueixen àudio i música cap a l\'exterior' },
                                { nom: '📱 Pantalla tàctil (mòbil / tauleta)', cat: 'Mixtes', desc: 'Mostra imatges (eixida) i rep pulsacions (entrada)' },
                                { nom: '📽️ Projector d\'aula', cat: 'Eixida', desc: 'Projecta la imatge de l\'ordinador a la paret' },
                                { nom: '🖱️ Ratolí òptic (Mouse)', cat: 'Entrada', desc: 'Envia la posició del cursor i els clics' },
                                { nom: '🖨️ Impressora multifunció (amb escàner)', cat: 'Mixtes', desc: 'Imprimeix documents (eixida) i digitalitza fulls (entrada)' },
                                { nom: '🎙️ Micròfon', cat: 'Entrada', desc: 'Capta el so i la veu per a enviar-los a l\'ordinador' },
                                { nom: '📄 Impressora làser estàndard', cat: 'Eixida', desc: 'Trau els documents impresos en paper' },
                                { nom: '🎧 Auriculars amb micròfon (Headset)', cat: 'Mixtes', desc: 'Reprodueixen so (eixida) i capten veu (entrada)' }
                            ]
                        }
                    },
                    {
                        fase: 4,
                        titol: 'Fase 4: El Gran Test de Mestria (10 Preguntes Finals)',
                        icon: '🎯',
                        descripcio: 'Demostra tot el que has aprés al Bloc 1 i al taller preparatori del Bloc 2 per a desbloquejar els +50 XP:',
                        preguntes: [
                            {
                                p: '1. Quina és la teua Identitat Digital oficial per a accedir a les plataformes de la Conselleria d\'Educació?',
                                opcions: [
                                    { text: 'El meu compte privat de Gmail o de TikTok.', correcta: false, exp: 'Els comptes privats no serveixen per a l\'entorn oficial de la Conselleria.' },
                                    { text: 'El meu correu d\'estudiant acabat en @alu.edu.gva.es.', correcta: true, exp: 'Molt bé! És el compte institucional que et dona accés a Aules, Teams, OneDrive i Office.' },
                                    { text: 'El número de telèfon mòbil dels meus pares.', correcta: false, exp: 'No, l\'alumnat té la seua pròpia ID digital.' }
                                ]
                            },
                            {
                                p: '2. Per a què s\'utilitza la plataforma Aules a l\'institut?',
                                opcions: [
                                    { text: 'Per a descarregar jocs pirata i pel·lícules.', correcta: false, exp: 'En absolut, és una plataforma exclusivament educativa.' },
                                    { text: 'Per a comprar material escolar en línia.', correcta: false, exp: 'Aules no és una botiga.' },
                                    { text: 'Per a rebre explicacions dels professors, consultar tasques, entregar treballs i veure notes.', correcta: true, exp: 'Exacte! És l\'entorn virtual d\'aprenentatge oficial.' }
                                ]
                            },
                            {
                                p: '3. Quins requisits mínims ha de complir una contrasenya per a ser considerada segura?',
                                opcions: [
                                    { text: 'Almenys 8 caràcters, combinant majúscules, minúscules, números i símbols.', correcta: true, exp: 'Excel·lent! Esta combinació fa que siga quasi impossible de desxifrar.' },
                                    { text: 'El meu any de naixement (ex: 2013).', correcta: false, exp: 'Massa curta i fàcil d\'endevinar per qualsevol conegut.' },
                                    { text: 'La paraula «contrasenya» escrita del revés.', correcta: false, exp: 'És una de les primeres proves que fan els programes d\'atac.' }
                                ]
                            },
                            {
                                p: '4. Què significa el concepte de «Netiqueta»?',
                                opcions: [
                                    { text: 'L\'etiqueta del preu que porten els ordinadors.', correcta: false, exp: 'No té res a veure amb els preus.' },
                                    { text: 'El conjunt de normes de respecte, cortesia i convivència positiva quan ens comuniquem a la xarxa.', correcta: true, exp: 'Molt bé! Tractar els altres a internet com ens agradaria que ens tractaren a nosaltres.' },
                                    { text: 'El nom que es posa als ordinadors de l\'institut.', correcta: false, exp: 'Això és el nom d\'equip o host.' }
                                ]
                            },
                            {
                                p: '5. Per què és molt recomanable utilitzar un Avatar i un Àlies en comptes de fotos personals reals?',
                                opcions: [
                                    { text: 'Perquè és obligatori per llei no tindre cara.', correcta: false, exp: 'No és obligatori, però sí una recomanació essencial de seguretat per a menors.' },
                                    { text: 'Perquè així podem insultar sense que ens enxampen.', correcta: false, exp: 'L\'anonimat mai s\'ha d\'usar per a fer mal; a més, el rastre digital sempre es pot investigar.' },
                                    { text: 'Perquè protegeix la nostra privadesa, intimitat i imatge enfront de desconeguts a la xarxa.', correcta: true, exp: 'Molt bé! Mantindre la privadesa és la clau de la seguretat digital.' }
                                ]
                            },
                            {
                                p: '6. A Microsoft Word, quina drecera de teclat fem servir per a DESFER una acció si ens equivoquem?',
                                opcions: [
                                    { text: 'Ctrl + C', correcta: false, exp: 'Ctrl + C serveix per a Copiar.' },
                                    { text: 'Ctrl + Z', correcta: true, exp: 'Exacte! Ctrl + Z és la teua xarxa de seguretat màgica a qualsevol programa.' },
                                    { text: 'Ctrl + V', correcta: false, exp: 'Ctrl + V serveix per a Apegar/Pegar.' }
                                ]
                            },
                            {
                                p: '7. A quina pestanya o menú de Word hem d\'anar per a afegir una Taula o una Imatge?',
                                opcions: [
                                    { text: 'A la pestanya «Inserir».', correcta: true, exp: 'Correcte! Tot allò que vulgues afegir o incrustar al document es troba a Inserir.' },
                                    { text: 'A la pestanya «Inici».', correcta: false, exp: 'A «Inici» trobem el format de lletra, paràgraf i colors.' },
                                    { text: 'A la pestanya «Vista».', correcta: false, exp: 'A «Vista» canviem la forma de veure el document o el zoom.' }
                                ]
                            },
                            {
                                p: '8. Quina és la diferència fonamental entre Hardware i Software?',
                                opcions: [
                                    { text: 'El Hardware és d\'ordinadors xicotets i el Software és d\'ordinadors gegants.', correcta: false, exp: 'No, tots els ordinadors tenen tant Hardware com Software.' },
                                    { text: 'Són dos paraules en anglés que signifiquen exactament el mateix.', correcta: false, exp: 'No, són conceptes oposats i complementaris.' },
                                    { text: 'El Hardware és la part física que es pot tocar (peces, cables, pantalla) i el Software són els programes i dades.', correcta: true, exp: 'Perfecte! Sense maquinari el programari no té on executar-se, i sense programari el maquinari és una caixa inútil.' }
                                ]
                            },
                            {
                                p: '9. Quin d\'estos elements és un SISTEMA OPERATIU (el programa base que gestiona tot l\'ordinador)?',
                                opcions: [
                                    { text: 'Spotify.', correcta: false, exp: 'Spotify és una aplicació per a escoltar música.' },
                                    { text: 'LliureX / Windows 11.', correcta: true, exp: 'Molt bé! Són els sistemes operatius que fan d\'intermediaris entre les peces físiques i tu.' },
                                    { text: 'Microsoft Word.', correcta: false, exp: 'Word és una aplicació de processament de text.' }
                                ]
                            },
                            {
                                p: '10. Si un desconegut et demana fotos personals a xarxes socials o algú et molesta a internet, què has de fer?',
                                opcions: [
                                    { text: 'No contestar, fer captura de pantalla com a prova i avisar de seguida als professors o a la família.', correcta: true, exp: 'Brillant! Esta és la regla d\'or per a protegir-se i resoldre qualsevol conflicte digital.' },
                                    { text: 'Enviar-li les fotos perquè no s\'enfade.', correcta: false, exp: 'Molt perillós! Mai s\'han d\'enviar fotos íntimes ni cedir a xantatges.' },
                                    { text: 'Callar-se i esborrar-ho tot perquè ningú se n\'assabente.', correcta: false, exp: 'Demanar ajuda a adults de confiança és fonamental i sempre et donaran suport.' }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'B2',
        numero: 2,
        titol: 'Dispositius Digitals',
        subtitol: 'Maquinari, programari, xarxes, obsolescència i ergonomia',
        icon: '🖥️',
        color: 'from-blue-600 to-indigo-700',
        reptes: [
            {
                id: 'B2_R1',
                numero: 1,
                titol: 'Estructura Bàsica i Introducció',
                descripcio: 'Descobrix què és un dispositiu digital, un ordinador i la ciència de la informàtica, i arranca el teu document oficial de treball a OneDrive.',
                punts: 25,

                // 1. Escalfament / Activitat inicial de diagnòstic abans d'obrir el Word
                activitatInicial: {
                    titol: '⚡ Escalfament: Què saps abans de començar?',
                    instruccions: 'Abans d\'obrir el teu Word, pensa en com està present la informàtica en el nostre dia a dia:',
                    pregunta: 'Quin d\'estos equips o màquines de la vida quotidiana conté un ordinador complet al seu interior?',
                    opcions: [
                        { text: 'Només els ordinadors grans de sobretaula amb torre i pantalla.', correcta: false, explicacio: 'Hui en dia els ordinadors són molt més que una torre sobre la taula!' },
                        { text: 'Un cotxe modern, una rentadora intel·ligent, una consola i un smartwatch: tots porten microprocessadors i memòria!', correcta: true, explicacio: 'Exacte! Qualsevol aparell electrònic programable que rep dades d\'entrada, les processa i produeix una acció o resultat és un ordinador.' },
                        { text: 'Cap dels anteriors: els ordinadors només existeixen als centres d\'investigació de la NASA.', correcta: false, explicacio: 'Fals! Vivim envoltats de xicotets ordinadors que gestionen els aparells que usem cada dia.' }
                    ]
                },

                // 2. Guia de treball amb la llista de comprovació integrada a cada pas
                guiaWord: {
                    titol: 'Guia Oficial de Treball en Word (OneDrive)',
                    arxiu: 'B2R1 - Dispositius Digitals.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Creació de l\'arxiu a OneDrive',
                            detall: 'Entra al teu OneDrive amb el correu d\'estudiant (@alu.edu.gva.es), obri la teua carpeta Informàtica i crea un document nou anomenat exactament: B2R1 - Dispositius Digitals.docx.',
                            casella: 'He creat el fitxer B2R1 - Dispositius Digitals.docx a la carpeta Informàtica.'
                        },
                        {
                            num: 2,
                            titol: 'Disseny de la Portada (Pàgina 1)',
                            detall: 'Fes una portada atractiva i formal: Títol centrat amb format gran ("DISPOSITIUS DIGITALS"), una imatge nítida d\'algun dispositiu digital i, a la part inferior, el teu Nom i Cognoms i el teu Grup (ex: 1r ESO B).',
                            consell: 'No deformes la imatge estirant-la dels costats; fes-ho sempre des de les cantonades per a mantindre la proporció.',
                            casella: 'He dissenyat la portada (Pàgina 1) amb títol centrat, imatge i les meues dades (Nom, Cognoms i Grup).'
                        },
                        {
                            num: 3,
                            titol: 'Fulla en blanc per a l\'Índex (Pàgina 2)',
                            detall: 'Inserta un Salt de Pàgina (Ctrl + Retorn) per a passar a la segona fulla. Deixa esta pàgina completament en blanc: serà l\'espai reservat per a la Taula de Continguts automàtica que inserirem en acabar.',
                            casella: 'He deixat la segona fulla en blanc amb un salt de pàgina per a la Taula de Continguts.'
                        },
                        {
                            num: 4,
                            titol: 'El primer punt: "Introducció" (Pàgina 3)',
                            detall: 'Fes un altre salt de pàgina fins a la pàgina 3. Escriu el text "Introducció" i aplica-li des de la pestanya d\'Inici l\'estil oficial "Títol 1".',
                            consell: 'Word utilitza els estils "Títol 1" per a saber automàticament quins títols han d\'aparéixer a l\'índex!',
                            casella: 'He escrit "Introducció" a la pàgina 3 i li he aplicat el format d\'estil "Títol 1".'
                        },
                        {
                            num: 5,
                            titol: 'Redacció de les 3 Definicions Fonamentals',
                            detall: 'Dins de l\'apartat d\'Introducció, redacta amb les teues pròpies paraules què és: Dispositiu digital, Ordinador i Informàtica. Consulta les targetes de suport que tens just ací baix:',
                            revelarConceptes: true,
                            casella: 'He redactat amb les meues paraules les definicions de: Dispositiu Digital, Ordinador i Informàtica.'
                        },
                        {
                            num: 6,
                            titol: 'Llistat amb 4 tipus de dispositius digitals',
                            detall: 'Afegeix almenys 4 tipus diferents de dispositius digitals (ex: ordinador de sobretaula, portàtil, smartphone, servidor, smartwatch o consola). Per a cadascun indica el seu nom com a subtítol (estil "Títol 2"), la seua funció i una foto nítida.',
                            casella: 'He inclòs el llistat d\'almenys 4 tipus de dispositius digitals amb nom, explicació i foto de cadascun.'
                        },
                        {
                            num: 7,
                            titol: 'Format coherent i neteja d\'informació d\'Internet',
                            detall: 'Revisa tot el document: utilitza sempre la mateixa font (ex: Arial o Calibri, mida 11 o 12) i el mateix interlineat. Si has buscat informació a la xarxa, elimina enllaços blaus, subratllats, fons grisos estranys i referències numèriques com "[2]".',
                            consell: 'Pega sempre amb "Pegar només text" (o selecciona el text i polsa l\'esborrador de format de Word).',
                            casella: 'He revisat la coherència del format: mateixa lletra i mida, sense enllaços blaus ni fons grisos.'
                        },
                        {
                            num: 8,
                            titol: 'Generació de la Taula de Continguts automàtica',
                            detall: 'Torna a la pàgina 2 (la que havíem deixat en blanc). Ves al menú "Referències" > "Taula de continguts". Word generarà l\'índex de forma 100% automàtica gràcies a haver utilitzat Títol 1 i Títol 2!',
                            casella: 'He anat a la pàgina 2 i he inserit la Taula de Continguts automàtica des de Referències.'
                        },
                        {
                            num: 9,
                            titol: 'Guardar i Entregar a Aules',
                            detall: 'Comprova que el document està guardat al teu OneDrive i penja l\'arxiu .docx a la tasca corresponent d\'Aules.',
                            casella: 'He comprovat que el document està guardat i l\'he penjat a la tasca d\'Aules.'
                        }
                    ]
                },

                // 3. Conceptes de suport teòric
                teoria: {
                    definicions: [
                        { terme: 'Informàtica', desc: 'Ciència que estudia el tractament automàtic i racional de la informació mitjançant sistemes electrònics (INFORmació + autoMÀTICA). Nascuda oficialment a França en 1962 (Informatique).' },
                        { terme: 'Ordinador', desc: 'Màquina electrònica programable basada en el cicle universal: Entrada de dades ➔ Processament (CPU i RAM) ➔ Eixida de resultats (pantalla, so, impressió).' },
                        { terme: 'Dispositiu Digital', desc: 'Aparell electrònic que treballa mitjançant el sistema binari de bits (zeros i uns), convertint les dades del món real en valors digitals precisos en lloc de senyals continus analògics.' }
                    ]
                },

                // 4. Activitats de resum final (Avaluables amb un sol intent, desbloquejades quan es completa la guia)
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. Origen i Concepte de la Informàtica',
                        pregunta: 'D\'on prové exactament la paraula "Informàtica" i quin és el seu objectiu?',
                        opcions: [
                            { text: 'D\'Internet + Formulari web.', correcta: false, explicacio: 'Incorrecte: Internet es va inventar dècades després que la paraula informàtica!' },
                            { text: 'D\'Informació + Automàtica: el tractament automàtic de la informació mitjançant màquines electròniques.', correcta: true, explicacio: 'Exacte! Es va crear a França en 1962 unint INFORMAtion + automaTIQUE.' },
                            { text: 'D\'Infinit + Matemàtica aplicada al càlcul numèric.', correcta: false, explicacio: 'Encara que té base matemàtica, prové d\'informació automàtica.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Arquitectura Universal de l\'Ordinador',
                        pregunta: 'Quin és l\'esquema universal de funcionament de qualsevol ordinador (Arquitectura bàsica)?',
                        opcions: [
                            { text: 'Descàrrega d\'Internet ➔ Instal·lació ➔ Apagat de l\'equip.', correcta: false, explicacio: 'Això són accions de l\'usuari, no l\'esquema de processament intern.' },
                            { text: 'Dispositius d\'Entrada (Input) ➔ Processament (CPU i Memòria) ➔ Dispositius d\'Eixida (Output).', correcta: true, explicacio: 'Molt bé! Rep dades del món exterior, les processa calculant a milions d\'operacions per segon i retorna un resultat.' },
                            { text: 'Bateria elèctrica ➔ Cable HDMI ➔ Wi-Fi.', correcta: false, explicacio: 'Això són components particulars, no l\'arquitectura general.' }
                        ]
                    },
                    {
                        tipus: 'classificador',
                        titol: '3. Taller de Classificació: Digital vs Analògic Tradicional',
                        instruccions: 'Tria per a cadascun si és Digital o Analògic (un sol intent per element):',
                        categories: ['Digital', 'Analògic'],
                        elements: [
                            { nom: 'Smartphone modern amb pantalla tàctil', categoria: 'Digital' },
                            { nom: 'Rellotge de corda clàssic amb engranatges i agulles', categoria: 'Analògic' },
                            { nom: 'Termòmetre tradicional de vidre amb mercuri', categoria: 'Analògic' },
                            { nom: 'Consola de videojocs (PlayStation, Switch, Xbox)', categoria: 'Digital' },
                            { nom: 'Casset antic de cinta magnètica de música', categoria: 'Analògic' },
                            { nom: 'Memòria USB / Unitat de disc SSD', categoria: 'Digital' },
                            { nom: 'Ràdio antiga de vàlvules amb dial d\'agulla giratòria', categoria: 'Analògic' },
                            { nom: 'Smartwatch amb sensor òptic de pulsacions', categoria: 'Digital' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '4. Format i Presentació del Treball',
                        pregunta: 'Quan trobes informació a Internet per a posar-la al teu treball de Word, com l\'has de deixar perquè tinga una bona presentació?',
                        opcions: [
                            { text: 'Apegar el text directament tal qual ve del web, encara que es quede amb fons gris, enllaços blaus o números com "[2]".', correcta: false, explicacio: 'Incorrecte: això queda molt descuidat i sembla que s\'haja copiat sense llegir.' },
                            { text: 'Deixar el text net, amb la mateixa lletra i mida que la resta del document, sense enllaços blaus i explicat amb les teues pròpies paraules.', correcta: true, explicacio: 'Molt bé! Això demostra cura pel treball, respecte per les normes de presentació i comprensió del que estàs escrivint.' },
                            { text: 'Canviar cada paràgraf amb un color i un tipus de lletra diferent.', correcta: false, explicacio: 'No: un document formal ha de ser uniforme, ordenat i fàcil de llegir.' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R2',
                numero: 2,
                titol: 'Hardware (Maquinari)',
                descripcio: 'Obrim la caixa de l\'ordinador: la Unitat Central, els perifèrics i l\'emmagatzematge.',
                punts: 25,
                teoria: {
                    partsPrincipals: [
                        { nom: 'Placa Base (Motherboard)', desc: 'La gran placa de circuits on es connecten tots els components de l\'ordinador.' },
                        { nom: 'Microprocessador (CPU)', desc: 'El cervell de l\'equip! S\'encarrega d\'executar les instruccions i fer els càlculs.' },
                        { nom: 'Memòria RAM', desc: 'Memòria de treball ultra-ràpida i volàtil (si s\'apaga el llum, s\'esborra tot el que no s\'haja guardat).' },
                        { nom: 'Ports de connexió', desc: 'USB, HDMI, Ethernet RJ-45, Jack d\'àudio... per on connectem els dispositius externs.' }
                    ]
                },
                activitats: [
                    {
                        tipus: 'taller_pc',
                        titol: 'Taller: Munta la Unitat Central',
                        instruccions: 'Fes clic o arrossega cada component intern a la seua funció corresponent dins de la torre:',
                        slots: [
                            { id: 'cpu', nom: 'El cervell calculador de l\'ordinador', correcte: 'Microprocessador (CPU)' },
                            { id: 'ram', nom: 'Memòria volàtil de treball que s\'esborra en apagar l\'equip', correcte: 'Memòria RAM' },
                            { id: 'motherboard', nom: 'La placa gran on es connecta tot', correcte: 'Placa Base' },
                            { id: 'power', nom: 'Transforma el corrent elèctric de la paret en energia apta', correcte: 'Font d\'Alimentació' },
                            { id: 'ssd', nom: 'Guarda les teues fotos, jocs i sistema operatiu de forma permanent', correcte: 'Disc SSD / HDD' }
                        ],
                        opcionsDisponibles: [
                            'Microprocessador (CPU)',
                            'Memòria RAM',
                            'Placa Base',
                            'Font d\'Alimentació',
                            'Disc SSD / HDD',
                            'Ratolí òptic'
                        ]
                    },
                    {
                        tipus: 'classificador_periferics',
                        titol: 'Classifica els Perifèrics',
                        instruccions: 'Classifica cada dispositiu segons el sentit de la informació (Entrada, Eixida o Mixt):',
                        elements: [
                            { nom: 'Teclat', categoria: 'Entrada' },
                            { nom: 'Monitor / Pantalla', categoria: 'Eixida' },
                            { nom: 'Ratolí', categoria: 'Entrada' },
                            { nom: 'Altaveus', categoria: 'Eixida' },
                            { nom: 'Micròfon', categoria: 'Entrada' },
                            { nom: 'Impressora tradicional', categoria: 'Eixida' },
                            { nom: 'Pantalla tàctil', categoria: 'Mixt' },
                            { nom: 'Impressora Multifunció (amb escàner)', categoria: 'Mixt' },
                            { nom: 'Ulleres de Realitat Virtual amb sensors', categoria: 'Mixt' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R3',
                numero: 3,
                titol: 'Software (Programari)',
                descripcio: 'L\'ànima de l\'ordinador: Sistemes Operatius, aplicacions i programari lliure.',
                punts: 25,
                teoria: {
                    resum: 'El Programari (Software) és la part lògica i intangible de l\'ordinador (instruccions, programes, dades). Sense programari, el maquinari és només metall i plàstic inútil.',
                    tipus: [
                        { tipus: 'Sistemes Operatius (SO)', funcio: 'Gestionen els recursos de l\'ordinador i serveixen de pont entre l\'usuari i el maquinari (ex: LliureX, Windows, Android, macOS).' },
                        { tipus: 'Aplicacions', funcio: 'Programes dissenyats per a realitzar tasques concretes (navegar per la web, editar vídeos, ofimàtica, jugar).' }
                    ]
                },
                activitats: [
                    {
                        tipus: 'identifica_so',
                        pregunta: 'Quin és el Sistema Operatiu lliure desenvolupat per la Generalitat Valenciana per als centres educatius?',
                        opcions: [
                            { text: 'Ubuntu Server', correcta: false },
                            { text: 'LliureX (basat en Linux)', correcta: true, explicacio: 'Molt bé! LliureX és el sistema operatiu oficial de la Conselleria d\'Educació, gratuït i en valencià.' },
                            { text: 'Windows 11 Edu', correcta: false }
                        ]
                    },
                    {
                        tipus: 'emparella_lliure',
                        titol: 'Programari Propietari vs Programari Lliure',
                        instruccions: 'Associa cada programa comercial propietari amb la seua alternativa lliure i gratuïta:',
                        parelles: [
                            { propietari: 'Microsoft Office (Word, Excel)', lliure: 'LibreOffice (Writer, Calc)' },
                            { propietari: 'Adobe Photoshop', lliure: 'GIMP' },
                            { propietari: 'Google Chrome', lliure: 'Mozilla Firefox' },
                            { propietari: 'Windows Media Player', lliure: 'VLC Media Player' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R4',
                numero: 4,
                titol: 'Xarxes d\'Ordinadors i Internet',
                descripcio: 'Com es connecten els dispositius, tipus de xarxes i què és una Adreça IP.',
                punts: 25,
                teoria: {
                    tipusXarxes: [
                        { nom: 'LAN (Local Area Network)', desc: 'Xarxa d\'àrea local (ex: la xarxa de l\'aula d\'informàtica o la de ta casa).' },
                        { nom: 'WLAN', desc: 'Xarxa local sense fils (Wi-Fi).' },
                        { nom: 'WAN (Wide Area Network)', desc: 'Xarxa d\'àrea àmplia que connecta ciutats o països sencers. El millor exemple és INTERNET!' }
                    ],
                    adrecaIP: 'L\'Adreça IP és un número únic que identifica cada dispositiu connectat a una xarxa (com el DNI o l\'adreça postal de la teua casa).'
                },
                activitats: [
                    {
                        tipus: 'simulador_xarxa',
                        pregunta: 'Quin equip de xarxa és l\'encarregat d\'enllaçar la xarxa de ta casa o de l\'institut amb la gran xarxa mundial d\'Internet?',
                        opcions: [
                            { text: 'Un altaveu intel·ligent', correcta: false },
                            { text: 'L\'encaminador o Router', correcta: true, explicacio: 'Exacte! El Router encaminarà els paquets de dades entre la teua xarxa local (LAN) i la xarxa exterior (Internet).' },
                            { text: 'Un cable HDMI', correcta: false }
                        ]
                    },
                    {
                        tipus: 'validacio_ip',
                        pregunta: 'Quin d\'estos exemples té el format correcte d\'una adreça IPv4 clàssica?',
                        opcions: [
                            { text: '192.168.1.45', correcta: true, explicacio: 'Molt bé! Està formada per 4 blocs de números separats per punts, cadascun entre 0 i 255.' },
                            { text: 'www.iesbenigaslo.es', correcta: false, explicacio: 'Això és un nom de domini web, no una adreça IP numèrica.' },
                            { text: '350.999.12.1', correcta: false, explicacio: 'Incorrecte: cap bloc d\'una IPv4 pot superar el valor 255.' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R5',
                numero: 5,
                titol: 'Societat Digital: Bretxa i Obsolescència',
                descripcio: 'L\'impacte de la tecnologia en les persones i en el medi ambient.',
                punts: 25,
                teoria: {
                    bretxa: 'La BRETXA DIGITAL és la desigualtat entre les persones que tenen accés i habilitats per utilitzar les tecnologies digitals i les que no (per motius econòmics, d\'edat o territorials).',
                    obsolescencia: 'L\'OBSOLESCÈNCIA PROGRAMADA és la planificació per part dels fabricants perquè un aparell deixe de funcionar o es quede desfasat després d\'un temps, obligant a comprar-ne un de nou. Genera tones de Residus d\'Aparells Elèctrics i Electrònics (RAEE).'
                },
                activitats: [
                    {
                        tipus: 'cas_practic',
                        titol: 'El Dilema Sostenible',
                        situacio: 'El mòbil d\'un familiar té 3 anys, funciona bé per a missatgeria i trucades, però la bateria li dura només mitja jornada. Quina és l\'opció més responsable i ecològica?',
                        opcions: [
                            { text: 'Llençar-lo al fem normal del carrer i comprar el model més car anunciat a la tele.', correcta: false, explicacio: 'Molt contaminant! Les bateries contenen metalls pesants molt perillosos.' },
                            { text: 'Canviar-li la bateria en una botiga de reparació per allargar-li la vida 2 anys més.', correcta: true, explicacio: 'Excel·lent! Reparar redueix el fem electrònic i estalvia recursos minerals valuosos.' },
                            { text: 'Deixar-lo oblidat en un calaix per sempre.', correcta: false, explicacio: 'És millor reparar-lo o, si ja no s\'usa, portar-lo a un ecoparc/punt net.' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R6',
                numero: 6,
                titol: 'Ergonomia i Unitats de Mesura',
                descripcio: 'Com protegir la teua esquena i vista, i com es mesura la informació digital.',
                punts: 25,
                teoria: {
                    ergonomia: [
                        'Distància a la pantalla: entre 40 i 70 cm (a la llargària del teu braç).',
                        'Altura del monitor: la vora superior de la pantalla ha d\'estar a l\'altura dels teus ulls.',
                        'Postura de l\'esquena: recta, recolzada al respatller, amb les cuixes horitzontals i els peus plans a terra.'
                    ],
                    unitats: [
                        '1 Bit: la unitat mínima (un 0 o un 1).',
                        '1 Byte (B) = 8 bits (un caràcter, com la lletra "A").',
                        '1 Kilobyte (KB) = 1.024 Bytes.',
                        '1 Megabyte (MB) = 1.024 KB (una foto típica d\'uns 3 a 5 MB).',
                        '1 Gigabyte (GB) = 1.024 MB (una pel·lícula en bona qualitat).',
                        '1 Terabyte (TB) = 1.024 GB (capacitat d\'un disc dur gran).'
                    ]
                },
                activitats: [
                    {
                        tipus: 'quiz_ergonomia',
                        pregunta: 'Quan estàs assegut a l\'aula d\'informàtica, quina és la postura recomanada per a l\'esquena i els colzes?',
                        opcions: [
                            { text: 'Tirar-se cap avant amb l\'esquena corbada i la cara a 10 cm de la pantalla.', correcta: false },
                            { text: 'Esquena ben recolzada al respatller i colzes formant un angle aproximat de 90 graus.', correcta: true, explicacio: 'Molt bé! Això evita dolors cervicals, contractures i fatiga muscular.' },
                            { text: 'Asseure\'s sobre una cama creuada i el monitor situat molt per damunt dels ulls.', correcta: false }
                        ]
                    },
                    {
                        tipus: 'calcul_bytes',
                        pregunta: 'Quants Megabytes (MB) aproximadament té 1 Gigabyte (GB)?',
                        opcions: [
                            { text: '100 MB', correcta: false },
                            { text: '1.024 MB (o al voltant de 1.000 MB)', correcta: true, explicacio: 'Correcte! En sistema binari 2^10 = 1.024 MB fan 1 GB.' },
                            { text: '8 MB', correcta: false, explicacio: '8 són els bits que formen 1 Byte!' }
                        ]
                    }
                ]
            },
            {
                id: 'B2_R7',
                numero: 7,
                titol: 'Comentari Personal i l\'Ordinador del Futur',
                descripcio: 'Expressa la teua opinió del treball i imagina com seran els ordinadors del demà.',
                punts: 25,
                teoria: {
                    instruccions: 'En este repte final del Bloc 2, compartiràs les teues conclusions. La teua reflexió quedarà registrada perquè el teu professor puga valorar el teu esforç i la teua creativitat.'
                },
                activitats: [
                    {
                        tipus: 'formulari_reflexio',
                        camps: [
                            { id: 'mes_agradat', etiqueta: 'El que més m\'ha agradat d\'este bloc de Dispositius Digitals:', placeholder: 'Ex: Conéixer les parts internes del PC i com funcionen les xarxes...' },
                            { id: 'menys_agradat', etiqueta: 'El que menys m\'ha agradat o el que m\'ha resultat més difícil:', placeholder: 'Ex: Recordar la diferència entre les unitats de mesura...' },
                            { id: 'cosa_nova', etiqueta: 'Una cosa que he aprés en este bloc i que abans no sabia:', placeholder: 'Ex: Que LliureX és el programari lliure de la Comunitat Valenciana...' },
                            { id: 'ordinador_ideal', etiqueta: 'Com seria l\'ordinador que t\'agradaria tindre? (prestacions, disseny, ús):', placeholder: 'Ex: Un portàtil lleuger amb molta bateria, disc SSD ràpid i pantalla antireflexos per a poder estudiar i dibuixar...' },
                            { id: 'ordinador_futur', etiqueta: 'Com creus que seran els ordinadors de l\'any 2050?', placeholder: 'Ex: Crec que estaran integrats en la roba o en lents de contacte, funcionaran amb computació quàntica...' }
                        ]
                    }
                ]
            }
        ]
    },
        {
        id: 'B3',
        numero: 3,
        titol: 'Buscadors i Internet',
        subtitol: 'Busca avançada, fonts fiables, guardar informació i investigació',
        icon: '🔍',
        color: 'from-emerald-600 to-teal-700',
        reptes: [
            {
                id: 'B3_P1',
                numero: 1,
                titol: 'Pràctica 1: Com Buscar',
                descripcio: 'Buscadors avançats, filtres i operadors de busca per a trobar informació precisa.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    tipus: [
                        { nom: '1. Busca en pàgina coneguda', desc: 'Ctrl + F per a trobar ràpidament una dada dins d\'un lloc web.' },
                        { nom: '2. Buscadors especialitzats', desc: 'Buscadors temàtics (PubMed, Google Acadèmic).' },
                        { nom: '3. Operadors de busca', desc: 'Cometes "frase exacta", filetype:pdf, site:domini.' }
                    ]
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Quin operador s\'utilitza per a buscar un tipus concret de fitxer (com un PDF)?',
                        opcions: [
                            { text: 'filetype:pdf', correcta: true, explicacio: 'Molt bé! filetype: filtra pel format desitjat.' },
                            { text: 'busca:pdf', correcta: false },
                            { text: 'download:pdf', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B3_P2',
                numero: 2,
                titol: 'Pràctica 2: Disney',
                descripcio: 'Busca guiada de fonts d\'informació i contrast de dades a Internet.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    resum: 'Verifica sempre l\'origen de les pàgines web i comprova que la informació estiga confirmada per diverses fonts independents.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Per a verificar si una notícia o dada d\'Internet és certa, què és el més recomanable?',
                        opcions: [
                            { text: 'Contrastar la informació en diverses fonts independents i fiables.', correcta: true, explicacio: 'Exacte! Mai hem de confiar en un sol enllaç sense verificar.' },
                            { text: 'Creure-la directament si té molts m\'agrada.', correcta: false },
                            { text: 'Compartir-la de seguida.', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B3_P3',
                numero: 3,
                titol: 'Pràctica 3: 1945',
                descripcio: 'Verificació històrica, busca avançada i fiabilitat de les dades digitals.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    resum: 'Aprendre a utilitzar dates, arxius digitals i buscadors per a investigar esdeveniments històrics.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Com pots buscar informació sobre un fet històric acotant els resultats a un any concret?',
                        opcions: [
                            { text: 'Afegint l\'any i cometes per a la frase exacta, com "1945".', correcta: true, explicacio: 'Molt bé! Les cometes asseguren que el motor busque exactament eixa data.' },
                            { text: 'Escriure només paraules soltes.', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B3_P4',
                numero: 4,
                titol: 'Pràctica 4: Coneix La Vall',
                descripcio: 'Investigació local, extracció de dades fiables i síntesi de continguts de la Vall d\'Uixó.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    resum: 'Aplicar totes les tècniques de busca aprenent sobre el patrimoni i la història de la Vall d\'Uixó.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Si busquem informació oficial sobre la Vall d\'Uixó, quina font és la més recomanada?',
                        opcions: [
                            { text: 'El portal municipal oficial (lavallduixo.es) o publicacions institucionals contrastades.', correcta: true, explicacio: 'Perfecte! Les fonts institucionals i arxius històrics són les més rigoroses.' },
                            { text: 'Un blog anònim sense autor conegut.', correcta: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'B4',
        numero: 4,
        titol: 'Presentacions Digitals',
        subtitol: 'Disseny responsable, imatges, llicències i exposició',
        icon: '🎨',
        color: 'from-purple-600 to-violet-800',
        reptes: [
            {
                id: 'B4_P1',
                numero: 1,
                titol: 'Tasca 1: Presentació Meravelles',
                descripcio: 'Bones pràctiques de disseny, ús responsable d\'imatges i llicències Creative Commons.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    reglesOr: [
                        'Poc text i lletra gran i clara.',
                        'Contrast alt entre el fons i les lletres.',
                        'Imatges de qualitat sense distorsionar i respectant drets d\'autor.'
                    ]
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Què significa que una imatge tinga una llicència Creative Commons (CC BY)?',
                        opcions: [
                            { text: 'Que podem utilitzar-la lliurement sempre que citem i reconeguem a l\'autor original.', correcta: true, explicacio: 'Molt bé! "BY" significa atribució (donar crèdit a l\'autor).' },
                            { text: 'Que està prohibit usar-la sota qualsevol concepte.', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B4_P2',
                numero: 2,
                titol: 'Tasca 2: Presentació Pròpia',
                descripcio: 'Creació de presentació i exposició oral de tema lliure propi amb disseny responsable.',
                punts: 25,
                aulesPunts: 300,
                puntsTotals: 325,
                teoria: {
                    resum: 'Estructurar una presentació pròpia: portada atractiva, índex, desenvolupament visual i conclusió clara.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Quina és la regla principal per a una bona exposició oral amb diapositives?',
                        opcions: [
                            { text: 'Utilitzar les diapositives com a suport visual i no llegir literalment parrafades llargues.', correcta: true, explicacio: 'Exacte! L\'atenció ha d\'estar en l\'explicació de l\'orador.' },
                            { text: 'Omplir tota la pantalla de text de dalt a baix.', correcta: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'B5',
        numero: 5,
        titol: 'Pensament Computacional',
        subtitol: 'Algoritmes, reptes de lògica i programació per blocs amb Code.org',
        icon: '🧩',
        color: 'from-pink-600 to-rose-700',
        reptes: [
            {
                id: 'B5_P1',
                numero: 1,
                titol: 'Projecte: Programació Code.org',
                descripcio: 'Pensament computacional: algorismes, bucles, condicionals i resolució de reptes.',
                punts: 25,
                aulesPunts: 300,
                puntsTotals: 325,
                teoria: {
                    resum: 'Un algorisme és una seqüència ordenada i finita d\'instruccions que resol un problema. Els bucles permeten automatitzar repeticions eficaçment.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'En programació, per a què serveix un BUCLE (loop)?',
                        opcions: [
                            { text: 'Per a repetir un conjunt d\'instruccions sense haver de reescriure-les.', correcta: true, explicacio: 'Exacte! Els bucles fan el codi eficient i net.' },
                            { text: 'Per a apagar l\'equip.', correcta: false }
                        ]
                    }
                ]
            }
        ]
    }
];

    // -------------------------------------------------------------
    // 4. SINTETITZADOR DE SO (WEB AUDIO API)
    // -------------------------------------------------------------
// Sintetitzador d'efectes de so amb Web Audio API (Sense fitxers externs)
class SoundFX {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
    }

    setEnabled(val) {
        this.enabled = val;
    }

    playClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.05);
            gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.05);
        } catch(e) {}
    }

    playKeypress() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(800 + Math.random() * 200, this.ctx.currentTime);
            gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.03);
        } catch(e) {}
    }

    playSuccess() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.08);
                gain.gain.setValueAtTime(0.12, now + idx * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now + idx * 0.08);
                osc.stop(now + idx * 0.08 + 0.25);
            });
        } catch(e) {}
    }

    playBadge() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const chords = [
                { f: 440, t: 0 },
                { f: 554.37, t: 0.1 },
                { f: 659.25, t: 0.2 },
                { f: 880, t: 0.35 }
            ];
            chords.forEach(c => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(c.f, now + c.t);
                gain.gain.setValueAtTime(0.15, now + c.t);
                gain.gain.exponentialRampToValueAtTime(0.001, now + c.t + 0.4);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now + c.t);
                osc.stop(now + c.t + 0.4);
            });
        } catch(e) {}
    }

    playLevelUp() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const fanfare = [
                { f: 523.25, t: 0,    d: 0.14 }, // C5
                { f: 659.25, t: 0.09, d: 0.14 }, // E5
                { f: 783.99, t: 0.18, d: 0.14 }, // G5
                { f: 1046.50, t: 0.28, d: 0.38 } // C6
            ];
            fanfare.forEach(n => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(n.f, now + n.t);
                gain.gain.setValueAtTime(0.14, now + n.t);
                gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now + n.t);
                osc.stop(now + n.t + n.d);
            });
        } catch(e) {}
    }

    playError() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.18);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.18);
        } catch(e) {}
    }
}

const sound = new SoundFX();

    // -------------------------------------------------------------
    // 5. CLIENT SUPABASE
    // -------------------------------------------------------------
// Client d'integració amb Supabase (v2.0) amb fallback automàtic a emmagatzematge local
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

class SupabaseManager {
    constructor() {
        this.url = localStorage.getItem('rdr_supabase_url') || 'https://jxscssjkcnvjlilftdom.supabase.co';
        this.anonKey = localStorage.getItem('rdr_supabase_key') || 'sb_publishable_2S0Xwvte5naru5fIFt-Qrg_uvKw7MaW';
        this.client = null;
        this.isCloudActive = false;
        this.init();
    }

    isValidUuid(val) {
        return typeof val === 'string' && UUID_REGEX.test(val);
    }

    init() {
        if (this.url) {
            this.url = this.url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        }
        if (this.url && this.anonKey && window.supabase) {
            try {
                this.client = window.supabase.createClient(this.url, this.anonKey);
                this.isCloudActive = true;
                console.log('✅ Supabase connectat correctament');
            } catch(e) {
                console.warn('⚠️ Error inicialitzant Supabase, s\'usarà mode local', e);
                this.isCloudActive = false;
            }
        } else {
            this.isCloudActive = false;
        }
    }

    setCredentials(url, anonKey) {
        this.url = url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        this.anonKey = anonKey.trim();
        localStorage.setItem('rdr_supabase_url', this.url);
        localStorage.setItem('rdr_supabase_key', this.anonKey);
        this.init();
        return this.isCloudActive;
    }

    clearCredentials() {
        this.url = '';
        this.anonKey = '';
        localStorage.removeItem('rdr_supabase_url');
        localStorage.removeItem('rdr_supabase_key');
        this.client = null;
        this.isCloudActive = false;
    }

    async testConnection() {
        if (!window.supabase) {
            return { ok: false, error: 'No s\'ha pogut carregar la llibreria @supabase/supabase-js des d\'Internet. Comprova la connexió de xarxa.' };
        }
        if (!this.url || !this.anonKey) {
            return { ok: false, error: 'Falta introduir la URL o la clau API de Supabase.' };
        }
        if (!this.client) {
            return { ok: false, error: 'No s\'ha pogut inicialitzar el client de Supabase.' };
        }
        try {
            const { error } = await this.client
                .from('configuracio_aula')
                .select('classe_id')
                .limit(1);

            if (error) {
                if (error.code === 'PGRST116' || error.message?.includes('does not exist') || error.code === '42P01') {
                    return { ok: false, error: 'S\'ha connectat a Supabase, però la taula "configuracio_aula" no s\'ha trobat. Recorda executar l\'esquema a l\'SQL Editor de Supabase (fitxer supabase_schema.sql).' };
                }
                if (error.code === '401' || error.message?.includes('JWT') || error.message?.includes('apikey')) {
                    return { ok: false, error: 'La clau d\'API no és vàlida o no té permisos. Revisa la clau Publishable Key.' };
                }
                return { ok: false, error: error.message || 'Error consultant taules de Supabase.' };
            }
            return { ok: true };
        } catch(e) {
            return { ok: false, error: e.message || 'Error de xarxa en connectar amb Supabase.' };
        }
    }

    // ----------------------------------------------------------------------
    // 1. PROFESSORS (Usuaris docents i administradors)
    // ----------------------------------------------------------------------
    async getProfessors() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('professors')
                .select('*')
                .eq('actiu', true);
            if (!error && Array.isArray(data) && data.length > 0) {
                return data.map(p => ({
                    id: p.id,
                    username: p.username,
                    nom: p.nom,
                    password: p.password,
                    rol: p.rol || 'professor',
                    classes: Array.isArray(p.classes) ? p.classes : [],
                    icon: p.icona || '👨‍🏫'
                }));
            }
        } catch(e) {
            console.warn('Error llegint professors de Supabase', e);
        }
        return null;
    }

    async saveProfessor(prof) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const { error } = await this.client
                .from('professors')
                .upsert({
                    id: prof.id,
                    username: prof.username,
                    nom: prof.nom,
                    password: prof.password,
                    rol: prof.rol || 'professor',
                    classes: prof.classes || [],
                    icona: prof.icon || prof.icona || '👨‍🏫',
                    actiu: prof.actiu !== false,
                    actualitzat_el: new Date().toISOString()
                }, { onConflict: 'id' });
            if (error) {
                console.warn('Error guardant professor a Supabase:', error);
                return false;
            }
            return true;
        } catch(e) {
            console.warn('Error de xarxa guardant professor', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 2. ALUMNES (Perfil, XP, Monedes, Insígnies, Notificacions i Progrés)
    // ----------------------------------------------------------------------
    async getAlumnes() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('alumnes')
                .select('*')
                .order('punts_totals', { ascending: false });
            if (!error && data) {
                return data
                    .filter(d => d.actiu !== false)
                    .map(d => ({
                        id: d.id,
                        nomReal: d.nom_real || '',
                        nia: d.nia || d.pin || '',
                        password: d.password || d.pin || 'ies1234',
                        alies: d.alies || '',
                        pin: d.pin || d.password || '',
                        classeId: d.classe_id,
                        grupId: d.grup_id,
                        avatar: d.avatar || 'robot-1',
                        onboardingCompletat: !!d.onboarding_completat,
                        punts: d.punts_totals || 0,
                        puntsAules: d.punts_aules || 0,
                        punts_aules: d.punts_aules || 0,
                        puntsWeb: d.punts_web || Math.max(0, (d.punts_totals || 0) - (d.punts_aules || 0)),
                        monedes: d.monedes || 0,
                        monedesAcumulades: d.monedes_acumulades || 0,
                        insignies: Array.isArray(d.insignies) ? d.insignies : [],
                        insigniaDestacada: d.insignia_destacada || null,
                        ultimNivellNotificat: d.ultim_nivell_notificat || 1,
                        insigniesNotificades: Array.isArray(d.insignies_notificades) ? d.insignies_notificades : [],
                        mecaStats: d.meca_stats || { maxLevel: 0, records: {} },
                        escapeEstat: d.escape_estat || {},
                        ultimAcces: d.ultim_acces || null
                    }));
            }
        } catch(e) {
            console.warn('Error llegint alumnes de Supabase', e);
        }
        return null;
    }

    async saveAlumne(alumne) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const puntsAules = typeof alumne.punts_aules === 'number'
                ? alumne.punts_aules
                : (typeof alumne.puntsAules === 'number' ? alumne.puntsAules : 0);
            const puntsTotals = alumne.punts || 0;
            const puntsWeb = Math.max(0, puntsTotals - puntsAules);

            const payload = {
                nom_real: alumne.nomReal || alumne.nom_real || '',
                nia: alumne.nia || alumne.pin || null,
                password: alumne.password || alumne.pin || 'ies2026',
                alies: alumne.alies || null,
                pin: alumne.pin || alumne.password || null,
                classe_id: alumne.classeId,
                grup_id: alumne.grupId,
                avatar: alumne.avatar || 'robot-1',
                onboarding_completat: !!alumne.onboardingCompletat,
                punts_totals: puntsTotals,
                punts_aules: puntsAules,
                punts_web: puntsWeb,
                monedes: alumne.monedes || 0,
                monedes_acumulades: alumne.monedesAcumulades || 0,
                insignies: Array.isArray(alumne.insignies) ? alumne.insignies : [],
                insignia_destacada: alumne.insigniaDestacada || null,
                ultim_nivell_notificat: alumne.ultimNivellNotificat || 1,
                insignies_notificades: Array.isArray(alumne.insigniesNotificades) ? alumne.insigniesNotificades : [],
                meca_stats: alumne.mecaStats || { maxLevel: 0, records: {} },
                escape_estat: alumne.escapeEstat || {},
                actualitzat_el: new Date().toISOString()
            };

            if (alumne.ultimAcces) {
                payload.ultim_acces = alumne.ultimAcces;
            }
            if (this.isValidUuid(alumne.id)) {
                payload.id = alumne.id;
            }

            const onConflictField = alumne.nia ? 'nia' : 'id';
            const { data, error } = await this.client
                .from('alumnes')
                .upsert(payload, { onConflict: onConflictField })
                .select();

            if (error) {
                console.error('Error pujant alumne a Supabase:', error);
                return null;
            }
            if (data && data[0]) {
                alumne.id = data[0].id;
                return data[0];
            }
        } catch(e) {
            console.warn('Error en xarxa Supabase guardant alumne', e);
        }
        return null;
    }

    async deleteAlumne(id) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(id)) return false;
        try {
            await this.client.from('alumnes').delete().eq('id', id);
            return true;
        } catch(e) {
            console.warn('Error esborrant alumne a Supabase', e);
        }
        return false;
    }

    // ----------------------------------------------------------------------
    // 3. PROGRÉS DE REPTES WEB (Qüestionaris, Tour, Escape Room...)
    // ----------------------------------------------------------------------
    async getProgresReptes() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('progres_reptes')
                .select('*');
            if (!error && Array.isArray(data)) {
                const progressMap = {};
                data.forEach(row => {
                    if (!progressMap[row.alumne_id]) progressMap[row.alumne_id] = {};
                    progressMap[row.alumne_id][row.repte_id] = {
                        blocId: row.bloc_id,
                        completat: !!row.completat,
                        estat: row.estat || (row.completat ? 'superat' : 'en_progres'),
                        punts: row.punts || 0,
                        nota: row.nota !== null ? Number(row.nota) : null,
                        respostes: row.respostes || {},
                        data: row.completat_el || row.actualitzat_el
                    };
                });
                return progressMap;
            }
        } catch(e) {
            console.warn('Error llegint progres_reptes de Supabase', e);
        }
        return null;
    }

    async saveProgresRepte(alumneId, blocId, repteId, punts, completat, respostes = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const nota = (respostes && typeof respostes.nota === 'number') ? respostes.nota : null;
            const now = new Date().toISOString();
            const { error } = await this.client
                .from('progres_reptes')
                .upsert({
                    alumne_id: alumneId,
                    bloc_id: blocId,
                    repte_id: repteId,
                    estat: completat ? 'superat' : 'en_progres',
                    punts: punts || 0,
                    nota: nota,
                    completat: !!completat,
                    respostes: respostes || {},
                    completat_el: completat ? now : null,
                    actualitzat_el: now
                }, { onConflict: 'alumne_id, repte_id' });
            if (error) console.warn('Error guardant progrés a Supabase:', error);
            return !error;
        } catch(e) {
            console.warn('Error guardant progrés a Supabase', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 4. TASQUES ENTREGADES (Aules, Word, Projectes, Kahoots)
    // ----------------------------------------------------------------------
    async getTasquesEntregades() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('tasques_entregades')
                .select('*');
            if (!error && Array.isArray(data)) {
                const map = {};
                data.forEach(row => {
                    if (!map[row.alumne_id]) map[row.alumne_id] = {};
                    map[row.alumne_id][row.tasca_id] = {
                        id: row.id,
                        blocId: row.bloc_id,
                        tascaId: row.tasca_id,
                        tipus: row.tipus,
                        estat: row.estat,
                        nota: row.nota !== null ? Number(row.nota) : null,
                        puntsXp: row.punts_xp || 0,
                        comentariDocent: row.comentari_docent || '',
                        corregitPer: row.corregit_per || null,
                        dataEntrega: row.data_entrega || row.actualitzat_el
                    };
                });
                return map;
            }
        } catch(e) {
            console.warn('Error llegint tasques_entregades de Supabase', e);
        }
        return null;
    }

    async saveTascaEntregada(alumneId, blocId, tascaId, datos = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const now = new Date().toISOString();
            const { error } = await this.client
                .from('tasques_entregades')
                .upsert({
                    alumne_id: alumneId,
                    bloc_id: blocId,
                    tasca_id: tascaId,
                    tipus: datos.tipus || 'aules',
                    estat: datos.estat || 'entregat',
                    nota: typeof datos.nota === 'number' ? datos.nota : null,
                    punts_xp: datos.puntsXp || 0,
                    comentari_docent: datos.comentariDocent || null,
                    corregit_per: datos.corregitPer || null,
                    data_entrega: datos.dataEntrega || now,
                    actualitzat_el: now
                }, { onConflict: 'alumne_id, tasca_id' });
            if (error) console.warn('Error guardant tasca entregada a Supabase:', error);
            return !error;
        } catch(e) {
            console.warn('Error de xarxa guardant tasca entregada', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 5. INSÍGNIES (Catàleg i Registre històric d'assignacions)
    // ----------------------------------------------------------------------
    async getInsigniesCataleg() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('insignies_cataleg')
                .select('*')
                .order('ordre', { ascending: true });
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint catàleg d\'insígnies de Supabase', e);
        }
        return null;
    }

    async updateInsigniaActiva(insigniaId, activa) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const { error } = await this.client
                .from('insignies_cataleg')
                .update({ activa: !!activa, actualitzat_el: new Date().toISOString() })
                .eq('id', insigniaId);
            return !error;
        } catch(e) {
            console.warn('Error actualitzant estat d\'insígnia a Supabase', e);
            return false;
        }
    }

    async syncCatalegInsignies(insigniesList = []) {
        if (!this.isCloudActive || !this.client || !Array.isArray(insigniesList) || insigniesList.length === 0) return false;
        try {
            // Respectar l'estat 'activa' preexistent configurat pel professor
            let existingMap = new Map();
            try {
                const { data: existingRows } = await this.client
                    .from('insignies_cataleg')
                    .select('id, activa');
                if (Array.isArray(existingRows)) {
                    existingMap = new Map(existingRows.map(r => [r.id, r.activa]));
                }
            } catch(e) {}

            const rows = insigniesList.map((b, idx) => ({
                id: b.id,
                nom: b.nom,
                categoria: b.categoria,
                bloc_id: b.blocId || null,
                punts_xp: b.punts || 0,
                monedes_bonus: b.monedes || 0,
                imatge: b.imatge || null,
                descripcio: b.descripcio || '',
                descripcio_aules: b.descripcioAules || null,
                ordre: idx + 1,
                activa: existingMap.has(b.id) ? !!existingMap.get(b.id) : (b.activa !== undefined ? !!b.activa : true),
                actualitzat_el: new Date().toISOString()
            }));
            const { error } = await this.client
                .from('insignies_cataleg')
                .upsert(rows, { onConflict: 'id' });
            if (error) console.warn('Error sincronitzant catàleg d\'insígnies:', error);
            return !error;
        } catch(e) {
            console.warn('Error sincronitzant catàleg d\'insígnies', e);
            return false;
        }
    }

    async saveAlumneInsignia(alumneId, insigniaId, meta = {}) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            const { error } = await this.client
                .from('alumne_insignies')
                .upsert({
                    alumne_id: alumneId,
                    insignia_id: insigniaId,
                    origen: meta.origen || 'manual',
                    punts_xp: meta.puntsXp || 0,
                    atorgada_per: meta.atorgadaPer || null,
                    motiu: meta.motiu || null,
                    notificada: !!meta.notificada,
                    atorgada_el: new Date().toISOString()
                }, { onConflict: 'alumne_id, insignia_id' });
            if (error) console.warn('Error guardant alumne_insignies:', error);
            return !error;
        } catch(e) {
            console.warn('Error guardant alumne_insignies', e);
            return false;
        }
    }

    async deleteAlumneInsignia(alumneId, insigniaId) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            await this.client
                .from('alumne_insignies')
                .delete()
                .eq('alumne_id', alumneId)
                .eq('insignia_id', insigniaId);
            return true;
        } catch(e) {
            console.warn('Error retirant alumne_insignies', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 6. MOVIMENTS D'XP I MONEDES (Auditoria i Saldo paral·lel CiberCoins)
    // ----------------------------------------------------------------------
    async registrarMovimentPunts(alumneId, origen, quantitatXp, motiu = '', referenciaId = null, registratPer = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId) || !quantitatXp) return false;
        try {
            await this.client
                .from('punts_moviments')
                .insert({
                    alumne_id: alumneId,
                    origen: origen,
                    referencia_id: referenciaId,
                    quantitat_xp: quantitatXp,
                    motiu: motiu,
                    registrat_per: registratPer
                });
            return true;
        } catch(e) {
            console.warn('Error registrant moviment d\'XP', e);
            return false;
        }
    }

    async getMonedesMoviments(alumneId = null) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            let query = this.client
                .from('monedes_moviments')
                .select('*')
                .order('creat_el', { ascending: false })
                .limit(200);
            if (alumneId && this.isValidUuid(alumneId)) {
                query = query.eq('alumne_id', alumneId);
            }
            const { data, error } = await query;
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint moviments de monedes', e);
        }
        return null;
    }

    async registrarMovimentMonedes(alumneId, quantitat, tipus = 'guany', concepte = '', referenciaId = null, registratPer = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId) || !quantitat) return false;
        try {
            const { error } = await this.client
                .from('monedes_moviments')
                .insert({
                    alumne_id: alumneId,
                    quantitat: quantitat,
                    tipus: tipus,
                    concepte: concepte,
                    referencia_id: referenciaId,
                    registrat_per: registratPer
                });
            return !error;
        } catch(e) {
            console.warn('Error registrant moviment de monedes', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 7. BENEFICIS / BOTIGA DE PRIVILEGIS D'AULA
    // ----------------------------------------------------------------------
    async getBeneficisCataleg() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('beneficis_cataleg')
                .select('*')
                .eq('actiu', true)
                .order('ordre', { ascending: true });
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint catàleg de beneficis', e);
        }
        return null;
    }

    async getBeneficisAdquirits(alumneId = null) {
        if (!this.isCloudActive || !this.client) return null;
        try {
            let query = this.client
                .from('beneficis_adquirits')
                .select('*')
                .order('sol_licitat_el', { ascending: false });
            if (alumneId && this.isValidUuid(alumneId)) {
                query = query.eq('alumne_id', alumneId);
            }
            const { data, error } = await query;
            if (!error && Array.isArray(data)) return data;
        } catch(e) {
            console.warn('Error llegint beneficis adquirits', e);
        }
        return null;
    }

    async adquirirBenefici(alumneId, beneficiId, costMonedes, notesAlumne = '') {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return null;
        try {
            const { data, error } = await this.client
                .from('beneficis_adquirits')
                .insert({
                    alumne_id: alumneId,
                    benefici_id: beneficiId,
                    cost_monedes: costMonedes,
                    estat: 'sol_licitat',
                    notes_alumne: notesAlumne || null
                })
                .select();
            if (!error && data && data[0]) return data[0];
        } catch(e) {
            console.warn('Error registrant benefici adquirit', e);
        }
        return null;
    }

    async actualitzarEstatBenefici(adquisicioId, nouEstat, gestionatPer = null, notesDocent = null) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(adquisicioId)) return false;
        try {
            const now = new Date().toISOString();
            const updateData = {
                estat: nouEstat,
                gestionat_per: gestionatPer,
                notes_docent: notesDocent,
                actualitzat_el: now
            };
            if (nouEstat === 'consumit') updateData.consumit_el = now;

            const { error } = await this.client
                .from('beneficis_adquirits')
                .update(updateData)
                .eq('id', adquisicioId);
            return !error;
        } catch(e) {
            console.warn('Error actualitzant estat de benefici', e);
            return false;
        }
    }

    // ----------------------------------------------------------------------
    // 8. CONFIGURACIÓ D'AULA I MECANOGRAFIA
    // ----------------------------------------------------------------------
    async getConfiguracioAula() {
        if (!this.isCloudActive || !this.client) return null;
        try {
            const { data, error } = await this.client
                .from('configuracio_aula')
                .select('*');
            if (!error && data) {
                const configMap = {};
                data.forEach(c => {
                    configMap[c.classe_id] = {
                        reptesOberts: Array.isArray(c.reptes_oberts) ? c.reptes_oberts : ['B1_R0', 'B1_FINAL'],
                        mecanografiaOberta: !!c.mecanografia_oberta,
                        mecaMaxLevel: typeof c.meca_max_level === 'number' ? c.meca_max_level : 0,
                        botigaOberta: !!c.botiga_oberta,
                        blocActiuManual: c.bloc_actiu_manual || null
                    };
                });
                return configMap;
            }
        } catch(e) {
            console.warn('Error llegint configuració de Supabase', e);
        }
        return null;
    }

    async saveConfiguracioAula(classeId, reptesOberts, mecanografiaOberta = false, extras = {}) {
        if (!this.isCloudActive || !this.client) return false;
        try {
            const payload = {
                classe_id: classeId,
                reptes_oberts: reptesOberts,
                mecanografia_oberta: !!mecanografiaOberta,
                actualitzat_el: new Date().toISOString()
            };
            if (typeof extras.mecaMaxLevel === 'number') payload.meca_max_level = extras.mecaMaxLevel;
            if (typeof extras.botigaOberta === 'boolean') payload.botiga_oberta = extras.botigaOberta;
            if (extras.blocActiuManual !== undefined) payload.bloc_actiu_manual = extras.blocActiuManual;

            const { error } = await this.client
                .from('configuracio_aula')
                .upsert(payload, { onConflict: 'classe_id' });
            return !error;
        } catch(e) {
            console.warn('Error actualitzant configuració d\'aula a Supabase', e);
            return false;
        }
    }

    async saveMecanografiaRecord(alumneId, llicoId, ppm, precisio, punts) {
        if (!this.isCloudActive || !this.client || !this.isValidUuid(alumneId)) return false;
        try {
            await this.client
                .from('mecanografia_records')
                .insert({
                    alumne_id: alumneId,
                    llico_id: llicoId,
                    ppm: ppm,
                    precisio: precisio,
                    punts: punts
                });
            return true;
        } catch(e) {
            return false;
        }
    }
}

const supabaseManager = new SupabaseManager();

    // -------------------------------------------------------------
    // 5.5 SISTEMA DE GAMIFICACIÓ (NIVELLS I INSÍGNIES)
    // -------------------------------------------------------------
// Sistema de Gamificació: Nivells (1 a 12), Insígnies i Càlcul de Progrés XP
// Taller de Relacions Digitals Responsables (1r ESO) - IES Benigasló

/**
 * Escala Oficial de 12 Nivells adaptables
 * Els nivells 1 a 4 es mantenen estrictament blindats per a respectar l'estat actual de l'alumnat.
 */
const NIVELLS = [
    {
        nivell: 1,
        codi: 'N1',
        nom: 'N1 - Apagat',
        minXP: 0,
        nextXP: 100,
        imatge: 'assets/insignies/Ins_Nivell_01_Apagat.jpg',
        emblema: '🔴',
        color: 'text-slate-400',
        colorBadge: 'bg-slate-900 border-slate-700 text-slate-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: El dispositiu encara no s\'ha iniciat. Rang inicial del curs (0 XP).'
    },
    {
        nivell: 2,
        codi: 'N2',
        nom: 'N2 - Encés',
        minXP: 100,
        nextXP: 300,
        imatge: 'assets/insignies/Ins_Nivell_02_Ences.jpg',
        emblema: '🟡',
        color: 'text-yellow-400',
        colorBadge: 'bg-yellow-950/50 border-yellow-700/60 text-yellow-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Primers passos al món digital. Requereix 100 XP per a assolir-lo.'
    },
    {
        nivell: 3,
        codi: 'N3',
        nom: 'N3 - Usuari',
        minXP: 300,
        nextXP: 600,
        imatge: 'assets/insignies/Ins_Nivell_03_Usuari.jpg',
        emblema: '🟢',
        color: 'text-emerald-400',
        colorBadge: 'bg-emerald-950/50 border-emerald-700/60 text-emerald-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Maneig autònom de les eines bàsiques de classe. Requereix 300 XP per a assolir-lo.'
    },
    {
        nivell: 4,
        codi: 'N4',
        nom: 'N4 - Explorador de carpetes',
        minXP: 600,
        nextXP: 900,
        imatge: 'assets/insignies/Ins_Nivell_04_ExploradorCarpetes.jpg',
        emblema: '📁',
        color: 'text-blue-400',
        colorBadge: 'bg-blue-950/50 border-blue-700/60 text-blue-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Organització impecable al núvol (OneDrive) i a l\'ordinador. Requereix 600 XP per a assolir-lo.'
    },
    {
        nivell: 5,
        codi: 'N5',
        nom: 'N5 - Programeta',
        minXP: 900,
        nextXP: 1200,
        imatge: 'assets/insignies/Ins_Nivell_05_Programeta.jpg',
        emblema: '💻',
        color: 'text-cyan-400',
        colorBadge: 'bg-cyan-950/50 border-cyan-700/60 text-cyan-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Comprensió de com funcionen les aplicacions per dins. Requereix 900 XP per a assolir-lo.'
    },
    {
        nivell: 6,
        codi: 'N6',
        nom: 'N6 - Admin Local',
        minXP: 1200,
        nextXP: 1550,
        imatge: 'assets/insignies/Ins_Nivell_06_AdminLocal.jpg',
        emblema: '🛡️',
        color: 'text-indigo-400',
        colorBadge: 'bg-indigo-950/50 border-indigo-700/60 text-indigo-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Control dels dispositius, permisos i perifèrics. Requereix 1.200 XP per a assolir-lo.'
    },
    {
        nivell: 7,
        codi: 'N7',
        nom: 'N7 - Superusuari',
        minXP: 1550,
        nextXP: 1900,
        imatge: 'assets/insignies/Ins_Nivell_07_Superusuari.jpg',
        emblema: '⚡',
        color: 'text-purple-400',
        colorBadge: 'bg-purple-950/50 border-purple-700/60 text-purple-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Velocitat, eficàcia i domini complet de l\'entorn TIC. Requereix 1.550 XP per a assolir-lo.'
    },
    {
        nivell: 8,
        codi: 'N8',
        nom: 'N8 - Hacker ètic',
        minXP: 1900,
        nextXP: 2250,
        imatge: 'assets/insignies/Ins_Nivell_08_HackerEtic.jpg',
        emblema: '🕵️',
        color: 'text-pink-400',
        colorBadge: 'bg-pink-950/50 border-pink-700/60 text-pink-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Utilització de la ciberseguretat per a ajudar i protegir. Requereix 1.900 XP per a assolir-lo.'
    },
    {
        nivell: 9,
        codi: 'N9',
        nom: 'N9 - Mestre del Codi',
        minXP: 2250,
        nextXP: 2600,
        imatge: 'assets/insignies/Ins_Nivell_09_MestreDelCodi.jpg',
        emblema: '👑',
        color: 'text-amber-400',
        colorBadge: 'bg-amber-950/50 border-amber-700/60 text-amber-300',
        monedes: 0,
        descripcio: 'Emblema de nivell: Creació de projectes propis de programació i algorismes. Requereix 2.250 XP per a assolir-lo.'
    },
    {
        nivell: 10,
        codi: 'N10',
        nom: 'N10 - Arquitecte de Sistemes',
        minXP: 2600,
        nextXP: 2950,
        imatge: 'assets/insignies/Ins_Nivell_10_ArquitecteSistemes.jpg',
        emblema: '🏛️',
        color: 'text-teal-400',
        colorBadge: 'bg-teal-950/50 border-teal-700/60 text-teal-300',
        monedes: 1,
        descripcio: 'Emblema de nivell superior: Disseny d\'estructures complexes, xarxes i fluxos digitals. Requereix 2.600 XP per a assolir-lo. Recompensa: 1 CiberCoin!'
    },
    {
        nivell: 11,
        codi: 'N11',
        nom: 'N11 - Ciberguardià Digital',
        minXP: 2950,
        nextXP: 3300,
        imatge: 'assets/insignies/Ins_Nivell_11_CiberguardiaDigital.jpg',
        emblema: '🛡️✨',
        color: 'text-violet-400',
        colorBadge: 'bg-violet-950/50 border-violet-700/60 text-violet-300',
        monedes: 1,
        descripcio: 'Emblema de rang d\'elit: Líder en responsabilitat, seguretat i bones pràctiques a la xarxa. Requereix 2.950 XP per a assolir-lo. Recompensa: 1 CiberCoin!'
    },
    {
        nivell: 12,
        codi: 'N12',
        nom: 'N12 - Llegenda Digital',
        minXP: 3300,
        nextXP: null,
        imatge: 'assets/insignies/Ins_Nivell_12_LlegendaDigital.jpg',
        emblema: '🌌',
        color: 'text-fuchsia-400',
        colorBadge: 'bg-fuchsia-950/50 border-fuchsia-600/70 text-fuchsia-200 animate-pulse',
        monedes: 1,
        descripcio: 'Emblema de màxim rang: Màxim nivell d\'excel·lència i trajectòria en tot 1r d\'ESO. Requereix 3.300 XP per a assolir-lo. Recompensa: 1 CiberCoin!'
    }
];

/**
 * Codi de Colors de les Insígnies (Sense doble marc; classes de vora i resplendor)
 */
const CATEGORIES_INSIGNIA = {
    PRO: {
        nom: 'Superació PRO',
        colorVora: 'border-amber-400',
        glow: 'hover:shadow-[0_0_15px_rgba(251,191,36,0.6)]',
        badgePill: 'bg-amber-950/80 border-amber-500/60 text-amber-300',
        icon: '🥇'
    },
    SUPERAT: {
        nom: 'Bloc Superat',
        colorVora: 'border-emerald-500',
        glow: 'hover:shadow-[0_0_15px_rgba(16,185,129,0.5)]',
        badgePill: 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300',
        icon: '🟢'
    },
    ACTIVITAT: {
        nom: 'Activitat / Repte Curricular',
        colorVora: 'border-blue-500',
        glow: 'hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]',
        badgePill: 'bg-blue-950/80 border-blue-500/60 text-blue-300',
        icon: '🔵'
    },
    ESPECIAL: {
        nom: 'Insígnia Especial',
        colorVora: 'border-purple-500',
        glow: 'hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]',
        badgePill: 'bg-purple-950/80 border-purple-500/60 text-purple-300',
        icon: '🟣'
    },
    MECANOGRAFIA: {
        nom: 'Gimnàs Mecanografia',
        colorVora: 'border-orange-400',
        glow: 'hover:shadow-[0_0_15px_rgba(251,146,60,0.6)]',
        badgePill: 'bg-orange-950/80 border-orange-500/60 text-orange-300',
        icon: '⌨️'
    },
    KAHOOT_1: {
        nom: '1r Podi Kahoot (Or)',
        colorVora: 'border-yellow-400',
        glow: 'hover:shadow-[0_0_15px_rgba(250,204,21,0.7)]',
        badgePill: 'bg-yellow-950/80 border-yellow-400/80 text-yellow-300',
        icon: '🏆'
    },
    KAHOOT_2: {
        nom: '2n Podi Kahoot (Plata)',
        colorVora: 'border-slate-300',
        glow: 'hover:shadow-[0_0_15px_rgba(203,213,225,0.6)]',
        badgePill: 'bg-slate-800/80 border-slate-400/60 text-slate-200',
        icon: '🥈'
    },
    KAHOOT_3: {
        nom: '3r Podi Kahoot (Bronze)',
        colorVora: 'border-amber-700',
        glow: 'hover:shadow-[0_0_15px_rgba(180,83,9,0.5)]',
        badgePill: 'bg-amber-950/90 border-amber-700/60 text-amber-400',
        icon: '🥉'
    },
    PLATINUM: {
        nom: 'Trofeu Platí (100%)',
        colorVora: 'border-cyan-300',
        glow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.8)]',
        badgePill: 'bg-cyan-950/90 border-cyan-400 text-cyan-200 animate-pulse',
        icon: '💎'
    },
    PENALITZACIO: {
        nom: 'Atenció / Incidència',
        colorVora: 'border-rose-600',
        glow: 'hover:shadow-[0_0_15px_rgba(225,29,72,0.6)]',
        badgePill: 'bg-rose-950/80 border-rose-600/70 text-rose-300',
        icon: '🔴'
    }
};

/**
 * Catàleg Oficial de totes les Insígnies del Curs
 */
const INSIGNIES = [
    // 💎 Màxim Guardó: Trofeu Platí (100% Insígnies Actives)
    { id: 'TROFEU_PLATI', nom: 'Trofeu Platí (100%)', categoria: 'PLATINUM', punts: 0, monedes: 3, imatge: 'assets/insignies/Ins_Trofeu_Plati.svg', descripcio: 'Atorgada automàticament a l\'alumnat que aconseguisca el 100% dels mèrits actius del curs: 10 de Bloc, 28 de Reptes Curriculars, 12 de Nivell, les Especials actives i almenys la Medalla d\'Or al Kahoot. Recompensa: 3 CiberCoins.' },

    // Bloc 1: Activitats Aules i Web
    { id: 'B1_R0', nom: 'B1 - Tour Virtual', categoria: 'ACTIVITAT', punts: 25, monedes: 0, imatge: 'assets/insignies/Ins_B1_R0_TourVirtual.svg', descripcio: 'Atorgada en completar el Tour Virtual interactiu i descobrir el funcionament de la plataforma web. Aporta 25 punts d\'experiència (XP).' },
    { id: 'B1_A1', nom: 'B1 - Mailer', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_01_Mailer.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 1 (Envia correu amb imatge) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A2', nom: 'B1 - Auler', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_02_Auler.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 2 (Penja imatge a Aules) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A3', nom: 'B1 - Perfilat', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_03_Perfilat.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 3 (Canvia el perfil) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A4', nom: 'B1 - OneDriver', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_04_OneDriver.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 4 (Carpetes OneDrive) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A5', nom: 'B1 - Horari Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_05_HorariDigital.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 5 (Horari digital a Word) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A6', nom: 'B1 - Connectat', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_06_Connectat.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 6 (Connecta Aules i Microsoft) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A7', nom: 'B1 - Avatar Creat', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_07_AvatarCreat.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 7 (Avatar digital) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A8', nom: 'B1 - Investigador', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_08_Investigador.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 8 (Conceptes d\'identitat digital) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A9', nom: 'B1 - Cibersegur', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_09_Cibersegur.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 9 (Vídeo de seguretat Virgínia) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A10', nom: 'B1 - Netiquetat', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_10_Netiquetat.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 10 (Normes de netiqueta) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A11', nom: 'B1 - Influencer', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_11_Influencer.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 11 (Influencer responsable) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_A12', nom: 'B1 - Test Superat', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Act_12_TestSuperat.jpg', descripcio: 'Atorgada en completar i superar l\'activitat 12 (Qüestionari d\'avaluació B1) del Bloc 1 (Identitat Digital) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B1_FINAL', nom: 'B1 - Escape Room', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B1_Final_EscapeRoom.svg', descripcio: 'Atorgada en resoldre amb èxit totes les fases de l\'Escape Room digital del Bloc 1 (Identitat Digital) a la web. Aporta 50 punts d\'experiència (XP).' },

    // Bloc 2: Tasques i Reptes d'Aules (Word / Pràctica)
    { id: 'B2_R1', nom: 'B2 - Estructurador Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R1.png', descripcio: 'Atorgada en completar i superar el Repte 1 (Estructura bàsica i introducció) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R2', nom: 'B2 - Tècnic de Hardware', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R2.png', descripcio: 'Atorgada en completar i superar el Repte 2 (Hardware i perifèrics) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R3', nom: 'B2 - Especialista en Software', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R3.png', descripcio: 'Atorgada en completar i superar el Repte 3 (Software i sistemes operatius) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R4', nom: 'B2 - Enginyer de Xarxes', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R4.png', descripcio: 'Atorgada en completar i superar el Repte 4 (Xarxes i connexió a internet) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R5', nom: 'B2 - Ciutadà Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R5.png', descripcio: 'Atorgada en completar i superar el Repte 5 (Societat digital: bretxa digital i obsolescència) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R6', nom: 'B2 - Expert en Bytes', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R6.png', descripcio: 'Atorgada en completar i superar el Repte 6 (Apartats addicionals: ergonomia i unitats de mesura) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R7', nom: 'B2 - Visionari Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R7.png', descripcio: 'Atorgada en completar i superar el Repte 7 (Comentari personal i entrega final) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },

    // Bloc 3: Pràctiques de Buscadors Web a Aules
    { id: 'B3_P1', nom: 'B3 - Rastrejador Web', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P1.jpg', descripcio: 'Atorgada en completar i superar la pràctica 1 (Buscar i guardar informació) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P2', nom: 'B3 - Detectiu Disney', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P2.jpg', descripcio: 'Atorgada en completar i superar la pràctica 2 (Búsquedes web: Disney) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P3', nom: 'B3 - Historiador Digital', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P3.jpg', descripcio: 'Atorgada en completar i superar la pràctica 3 (Búsquedes encadenades: 1945) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P4', nom: 'B3 - Valler Expert', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P4.jpg', descripcio: 'Atorgada en completar i superar la pràctica 4 (Coneix La Vall) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },

    // Bloc 4: Tasques de Presentacions Digitals a Aules
    { id: 'B4_P1', nom: 'B4 - Creador de Meravelles', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B4_P1_CreadorMeravelles.svg', descripcio: 'Atorgada en completar i superar la pràctica 1 (Les Meravelles del Món) del Bloc 4 (Presentacions Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B4_P2', nom: 'B4 - Director Creatiu', categoria: 'ACTIVITAT', punts: 300, monedes: 0, imatge: 'assets/insignies/Ins_B4_P2_DirectorCreatiu.svg', descripcio: 'Atorgada en completar i superar el treball individual (Presentació pròpia) del Bloc 4 (Presentacions Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 300 punts d\'experiència (XP).' },

    // Bloc 5: Tasques de Pensament Computacional i Programació a Aules
    { id: 'B5_P1', nom: 'B5 - Enginyer de Blocs', categoria: 'ACTIVITAT', punts: 300, monedes: 0, imatge: 'assets/insignies/Ins_B5_P1_EnginyerBlocs.svg', descripcio: 'Atorgada en completar i superar els reptes de programació a Code.org del Bloc 5 (Pensament Computacional i Programació) amb una qualificació igual o superior a 5. Aporta 300 punts d\'experiència (XP).' },

    // Insígnies de Superació de Blocs (OK = Verd, PRO = Daurat)
    { id: 'B1_OK', nom: 'Bloc 1 Superat', categoria: 'SUPERAT', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_B1A_IdentitatDigital.jpg', descripcio: 'Insígnia atorgada a l\'alumnat que supere els continguts del Bloc 1 (Identitat Digital) amb una qualificació igual o superior a 5. No atorga punts d\'XP.' },
    { id: 'B1_PRO', nom: 'Bloc 1 PRO', categoria: 'PRO', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_B1B_IdentitatDigitalPRO.jpg', descripcio: 'Insígnia d\'excel·lència atorgada a l\'alumnat que supere els continguts del Bloc 1 (Identitat Digital) amb una qualificació igual o superior a 9. La recepció d\'esta insígnia atorga 1 CiberCoin (moneda digital).' },
    { id: 'B2_OK', nom: 'Bloc 2 Superat', categoria: 'SUPERAT', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_B2A_DispositiusDigitals.jpg', descripcio: 'Insígnia atorgada a l\'alumnat que supere els continguts del Bloc 2 (Dispositius Digitals) amb una qualificació igual o superior a 5. No atorga punts d\'XP.' },
    { id: 'B2_PRO', nom: 'Bloc 2 PRO', categoria: 'PRO', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_B2B_DispositiusDigitalsPRO.jpg', descripcio: 'Insígnia d\'excel·lència atorgada a l\'alumnat que supere els continguts del Bloc 2 (Dispositius Digitals) amb una qualificació igual o superior a 9. La recepció d\'esta insígnia atorga 1 CiberCoin (moneda digital).' },
    { id: 'B3_OK', nom: 'Bloc 3 Superat', categoria: 'SUPERAT', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_B3A_BuscadorsWeb.jpg', descripcio: 'Insígnia atorgada a l\'alumnat que supere els continguts del Bloc 3 (Buscadors Web) amb una qualificació igual o superior a 5. No atorga punts d\'XP.' },
    { id: 'B3_PRO', nom: 'Bloc 3 PRO', categoria: 'PRO', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_B3B_BuscadorsWebPRO.jpg', descripcio: 'Insígnia d\'excel·lència atorgada a l\'alumnat que supere els continguts del Bloc 3 (Buscadors Web) amb una qualificació igual o superior a 9. La recepció d\'esta insígnia atorga 1 CiberCoin (moneda digital).' },
    { id: 'B4_OK', nom: 'Bloc 4 Superat', categoria: 'SUPERAT', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_B4_PresentacionsDigitals.jpg', descripcio: 'Insígnia atorgada a l\'alumnat que supere els continguts del Bloc 4 (Presentacions Digitals) amb una qualificació igual o superior a 5. No atorga punts d\'XP.' },
    { id: 'B4_PRO', nom: 'Bloc 4 PRO', categoria: 'PRO', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_B4B_PresentacionsDigitalsPRO.jpg', descripcio: 'Insígnia d\'excel·lència atorgada a l\'alumnat que supere els continguts del Bloc 4 (Presentacions Digitals) amb una qualificació igual o superior a 9. La recepció d\'esta insígnia atorga 1 CiberCoin (moneda digital).' },
    { id: 'B5_OK', nom: 'Bloc 5 Superat', categoria: 'SUPERAT', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_B5A_Programacio.jpg', descripcio: 'Insígnia atorgada a l\'alumnat que supere els continguts del Bloc 5 (Pensament Computacional i Programació) amb una qualificació igual o superior a 5. No atorga punts d\'XP.' },
    { id: 'B5_PRO', nom: 'Bloc 5 PRO', categoria: 'PRO', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_B5B_ProgramacioPRO.jpg', descripcio: 'Insígnia d\'excel·lència atorgada a l\'alumnat que supere els continguts del Bloc 5 (Pensament Computacional i Programació) amb una qualificació igual o superior a 9. La recepció d\'esta insígnia atorga 1 CiberCoin (moneda digital).' },

    // Especials i Mèrits
    { id: 'ESP_01', nom: 'ESP - Benvingut', categoria: 'ESPECIAL', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Esp_01_Benvingut.svg', descripcio: 'Insígnia especial atorgada per la primera connexió i exploració inicial de la plataforma del curs.' },
    { id: 'ESP_02', nom: 'ESP - Mentor Digital', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_02_MentorDigital.svg', descripcio: 'Insígnia especial atorgada quan l\'alumnat ajuda regularment i de manera solidària als companys a fer les tasques una vegada ha acabat la seua faena. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_03', nom: 'ESP - Velocista Digital', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_03_VelocistaDigital.svg', descripcio: 'Insígnia especial atorgada quan l\'alumnat acaba regularment les tasques de forma ràpida, autònoma i amb un nivell excel·lent de qualitat i cura. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_04', nom: 'ESP - Explorador de Recursos', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_04_ExploradorRecursos.svg', descripcio: 'Insígnia especial: Si has vist este missatge has d\'avisar al professor per tal que t\'assigne la insígnia «Explorador de recursos». Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP) i, a més, si eres el primer de la teua classe a descobrir-ho, una CiberCoin extra!' },
    { id: 'ESP_05', nom: 'ESP - Debugger', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_05_Debugger.svg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que detecte, diagnostique o comunique alguna errada als materials i recursos utilitzats durant el curs. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP) i, a més, el primer alumne de la classe a reportar una errada s\'emportarà 1 CiberCoin extra!' },
    { id: 'ESP_06', nom: 'ESP - Guardonat en Equip', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_06_GuardonatEquip.svg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que en les tasques realitzades en equip demostre un treball cooperatiu exemplar, respectuós i coordinat. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_07', nom: 'ESP - Superador', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_07_Superador.svg', descripcio: 'Insígnia especial atorgada quan l\'alumnat fa i supera una tasca opcional proposada a classe, demostrant constància i superació. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_08', nom: 'ESP - Visitant TIC', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_08_VisitantTIC.svg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que realitze la visita formativa al Museu de la Informàtica de la UPV. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_09', nom: 'ESP - Scratcher', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_09_Scratcher.svg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que realitze el taller d\'Scratch (a l\'excursió planificada a la UPV o a l\'aula en cas de no fer-se l\'eixida). Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_10', nom: 'ESP - Investigador Expert', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_10_InvestigadorExpert.svg', descripcio: 'Insígnia especial atorgada a l\'alumnat que siga capaç de trobar sense ajuda la resposta a la pregunta 1 o a la pregunta 7 de la pràctica «Coneix La Vall» durant el Bloc de Buscadors Web. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP). A més, hi ha 2 CiberCoins en joc per classe: 1 per al primer que responga la pregunta 1 i 1 per al primer que responga la 7 sense ajuda.' },
    { id: 'ESP_11', nom: 'ESP - Presentador', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_11_Presentador.svg', descripcio: 'Insígnia especial atorgada a l\'alumnat que realitze una exposició oral clara, entenedora i de bon nivell davant la resta de la classe durant el Bloc de Presentacions Digitals. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_12', nom: 'ESP - Busca-Paraules', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_12_BuscaParaules.svg', descripcio: 'Insígnia especial atorgada quan l\'alumnat resol i entrega la tasca opcional de la sopa de lletres de conceptes digitals. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_13', nom: 'ESP - Ciberciutadà Exemplar', categoria: 'ESPECIAL', activa: false, punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_13_CiberciutadaExemplar.svg', descripcio: 'Insígnia especial de convivència positiva atorgada a l\'alumnat que finalitze el trimestre o el curs sense cap avís ni insígnia negativa a l\'aula. Aporta 50 punts d\'experiència (XP).' },
    // Gimnàs de Mecanografia (Automàtiques)
    { id: 'MEC_01', nom: 'MECA - Mecanògraf Bronze', categoria: 'MECANOGRAFIA', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Mec_01_Bronze.svg', descripcio: 'Insígnia atorgada automàticament en completar els Blocs 1, 2 i 3 (lliçons 1 a 15) del Gimnàs de Mecanografia, dominant totes les lletres del teclat.' },
    { id: 'MEC_02', nom: 'MECA - Mecanògraf Plata', categoria: 'MECANOGRAFIA', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Mec_02_Plata.svg', descripcio: 'Insígnia atorgada automàticament en completar el Bloc 4 (lliçons 1 a 20) del Gimnàs de Mecanografia, dominant majúscules, accents valencians, puntuació i nombres.' },
    { id: 'MEC_03', nom: 'MECA - Mestre del Teclat', categoria: 'MECANOGRAFIA', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_Mec_03_Or.svg', descripcio: 'Insígnia d\'excel·lència atorgada automàticament en completar les 25 lliçons del Gimnàs de Mecanografia (Bloc 5 inclòs). Recompensa: 1 CiberCoin!' },
    { id: 'MEC_04', nom: 'MECA - Precisió Quirúrgica', categoria: 'MECANOGRAFIA', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Mec_04_PrecisioQuirurgica.svg', descripcio: 'Insígnia de mecanografia atorgada automàticament en completar una lliçó sencera del Gimnàs (totes les fases) amb un 100% de precisió (0 errades). Aporta 50 punts d\'experiència (XP).' },
    { id: 'MEC_05', nom: 'MECA - Dit de Llamp', categoria: 'MECANOGRAFIA', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Mec_05_DitDeLlamp.svg', descripcio: 'Insígnia de mecanografia atorgada automàticament en superar una lliçó del Gimnàs amb una velocitat igual o superior a 40 PPM i una precisió mínima del 95%. Aporta 50 punts d\'experiència (XP).' },

    // Kahoots (Podi d'Aula)
    { id: 'KHT_01', nom: 'KHT - Guanyador de Kahoot', categoria: 'KAHOOT_1', punts: 100, monedes: 1, imatge: 'assets/insignies/ins_kahoot_1.jpg', descripcio: 'Primer lloc (Medalla d\'Or) a la partida o torneig competitiu de Kahoot a l\'aula. Atorga 100 XP i 1 CiberCoin.' },
    { id: 'KHT_02', nom: 'KHT - Plata al Kahoot', categoria: 'KAHOOT_2', punts: 50, monedes: 0, imatge: 'assets/insignies/ins_kahoot_2.jpg', descripcio: 'Segon lloc (Medalla de Plata) a la partida o torneig competitiu de Kahoot a l\'aula. Atorga 50 XP.' },
    { id: 'KHT_03', nom: 'KHT - Bronze al Kahoot', categoria: 'KAHOOT_3', punts: 25, monedes: 0, imatge: 'assets/insignies/ins_kahoot_3.jpg', descripcio: 'Tercer lloc (Medalla de Bronze) a la partida o torneig competitiu de Kahoot a l\'aula. Atorga 25 XP.' },

    // Convivència i Incidències d'Aula (Penalitzacions: 4 Directes i 4 Progressives de 5 avisos)
    { id: 'EN_01', nom: 'Absent', categoria: 'PENALITZACIO', tipusPenalitzacio: 'directa', bloqueigDies: 7, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_01_Absent.jpg', descripcio: 'Falta d\'assistència reiterada i injustificada a les sessions del taller, impedint el seguiment normal de la matèria. Directa (-50 XP) i bloqueja la insígnia destacada 7 dies.' },
    { id: 'EN_04', nom: 'Escapista', categoria: 'PENALITZACIO', tipusPenalitzacio: 'directa', bloqueigDies: 7, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_04_Escapista.jpg', descripcio: 'Absència prolongada de l\'aula en anar al bany o eixida indeguda que interromp el ritme de treball. Directa (-50 XP) i bloqueja la insígnia destacada 7 dies.' },
    { id: 'EN_07', nom: 'El Fotocòpia', categoria: 'PENALITZACIO', tipusPenalitzacio: 'directa', bloqueigDies: 7, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_07_ElFotocopia.jpg', descripcio: 'Entrega d\'una tasca copiada d\'un company o d\'Internet/IA sense elaboració pròpia. Directa (-50 XP) i bloqueja la insígnia destacada 7 dies.' },
    { id: 'EN_03', nom: 'El Troll', categoria: 'PENALITZACIO', tipusPenalitzacio: 'directa', bloqueigPermanent: true, bloqueigDies: null, punts: -100, monedes: 0, imatge: 'assets/insignies/Ins_Neg_03_ElTroll.jpg', descripcio: 'Conducta molt greu, falta de respecte cap als companys o el professorat, o incompliment seriós de les normes (equivalent a un part d\'ordre). Directa (-100 XP) i queda bloquejada com a destacada per a tot el curs.' },
    { id: 'EN_02', nom: 'El Pesat', categoria: 'PENALITZACIO', tipusPenalitzacio: 'progressiva', maxAvisos: 5, puntsPerAvis: -10, bloqueigDies: 14, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_02_ElPesat.jpg', descripcio: 'Comportament inadequat o interrupcions repetides a l\'aula que obliguen a cridar l\'atenció. Progressiva: -10 XP per avís (5 avisos = -50 XP, insígnia completa i bloqueig destacada 14 dies).' },
    { id: 'EN_06', nom: 'Fora de Joc', categoria: 'PENALITZACIO', tipusPenalitzacio: 'progressiva', maxAvisos: 5, puntsPerAvis: -10, bloqueigDies: 14, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_06_ForaDeJoc.jpg', descripcio: 'Ús de videojocs o pàgines d\'oci a l\'ordinador durant la classe sense haver acabat abans la faena encomanada. Progressiva: -10 XP per avís (5 avisos = -50 XP, insígnia completa i bloqueig destacada 14 dies).' },
    { id: 'EN_08', nom: 'Trencacables', categoria: 'PENALITZACIO', tipusPenalitzacio: 'progressiva', maxAvisos: 5, puntsPerAvis: -10, bloqueigDies: 14, punts: -50, monedes: 0, imatge: 'assets/insignies/Ins_Neg_08_Trencacables.jpg', descripcio: 'Mal ús o falta de cura del material informàtic (colpejar teclats, desconnectar cables, deixar la sessió oberta o el lloc desordenat). Progressiva: -10 XP per avís (5 avisos = -50 XP, insígnia completa i bloqueig destacada 14 dies).' },
    { id: 'EN_05', nom: 'Mòbilmaníac', categoria: 'PENALITZACIO', tipusPenalitzacio: 'progressiva', maxAvisos: 5, puntsPerAvis: -20, bloqueigDies: 14, punts: -100, monedes: 0, imatge: 'assets/insignies/Ins_Neg_05_Mobilmaniac.jpg', descripcio: 'Ús del telèfon mòbil o d\'altres dispositius digitals no autoritzats durant la classe. Progressiva: -20 XP per avís (5 avisos = -100 XP, insígnia completa i bloqueig destacada 14 dies).' }
];

/**
 * Retorna l'objecte complet de nivell, progrés i missatge motivador per a un determinat total d'XP
 */
function getLevelForXP(totalXP = 0) {
    const xp = Math.max(0, parseInt(totalXP, 10) || 0);

    // Buscar el nivell corresponent
    let currentLevel = NIVELLS[0];
    for (let i = NIVELLS.length - 1; i >= 0; i--) {
        if (xp >= NIVELLS[i].minXP) {
            currentLevel = NIVELLS[i];
            break;
        }
    }

    const nextLevel = NIVELLS.find(n => n.nivell === currentLevel.nivell + 1) || null;

    if (!nextLevel) {
        return {
            ...currentLevel,
            puntsActuals: xp,
            esMaximNivell: true,
            puntsFalten: 0,
            percentatgeProgres: 100,
            missatgeProgres: '👑 Has assolit el rang màxim de Llegenda Digital!'
        };
    }

    const tramXP = nextLevel.minXP - currentLevel.minXP;
    const guanyatAlTram = xp - currentLevel.minXP;
    const percent = Math.min(100, Math.max(0, Math.round((guanyatAlTram / tramXP) * 100)));
    const falten = nextLevel.minXP - xp;

    return {
        ...currentLevel,
        puntsActuals: xp,
        seguentNivell: nextLevel,
        esMaximNivell: false,
        puntsFalten: falten,
        percentatgeProgres: percent,
        missatgeProgres: `Falten ${falten} punts per a ser ${nextLevel.nom}`
    };
}

/**
 * Retorna la configuració d'estil visual d'una insígnia segons la seua categoria
 */
function getBadgeCategoryStyle(categoria) {
    return CATEGORIES_INSIGNIA[categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
}

/**
 * Retorna la informació d'una insígnia pel seu identificador
 */
function getBadgeById(id) {
    if (!id) return null;
    return INSIGNIES.find(b => b.id === id) || null;
}

/**
 * Llista oficial de les 28 Tasques i Reptes Curriculars (Blocs 1 a 5)
 * Utilitzada per al seguiment de tasques de l'alumnat i la matriu d'aula docent
 */
const CURRICULAR_TASKS = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT').map(b => {
    let bloc = 'Bloc 1: Identitat Digital';
    let blocCurt = 'B1';
    let short = b.id;
    if (b.id.startsWith('B1_')) {
        bloc = 'Bloc 1: Identitat Digital';
        blocCurt = 'B1';
        short = b.id === 'B1_R0' ? 'Tour' : (b.id === 'B1_FINAL' ? 'Esc' : b.id.replace('B1_', ''));
    } else if (b.id.startsWith('B2_')) {
        bloc = 'Bloc 2: Dispositius Digitals';
        blocCurt = 'B2';
        short = b.id.replace('B2_', '');
    } else if (b.id.startsWith('B3_')) {
        bloc = 'Bloc 3: Buscadors Web';
        blocCurt = 'B3';
        short = b.id.replace('B3_', '');
    } else if (b.id.startsWith('B4_')) {
        bloc = 'Bloc 4: Presentacions Digitals';
        blocCurt = 'B4';
        short = b.id.replace('B4_', '');
    } else if (b.id.startsWith('B5_')) {
        bloc = 'Bloc 5: Pensament Computacional';
        blocCurt = 'B5';
        short = 'Code';
    }
    return {
        id: b.id,
        codi: b.id,
        nom: b.nom,
        bloc,
        blocCurt,
        short,
        xp: b.punts,
        imatge: b.imatge,
        descripcio: b.descripcio
    };
});

/**
 * Utilitat d'ordenació per cognom (estàndard acadèmic Ítaca / Aules)
 * Converteix "Nom Cognom1 Cognom2" en "Cognom1 Cognom2, Nom"
 */
function getSortableSurname(studentOrName) {
    if (!studentOrName) return '';
    const raw = typeof studentOrName === 'string' 
        ? studentOrName.trim() 
        : ((studentOrName.nomReal || studentOrName.alies || '').trim());
    if (!raw) return '';
    if (raw.includes(',')) return raw;
    const parts = raw.split(/\s+/);
    if (parts.length > 1) {
        return parts.slice(1).join(' ') + ', ' + parts[0];
    }
    return raw;
}




    // -------------------------------------------------------------
    // 6. ESTAT GLOBAL (STATE)
    // -------------------------------------------------------------
// Gestió de l'estat global de la plataforma

// Alumne virtual avançat per a simulació docent (MAI es guarda ni apareix als rànquings)
const VIRTUAL_DEMO_STUDENT = {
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
    escapeEstat: {
        _convivencia: {
            avisos: {
                'EN_06': 3, // Fora de Joc: 3/5 avisos (-30 XP)
                'EN_02': 2  // El Pesat: 2/5 avisos (-20 XP)
            },
            destacadaBloquejada: {
                badgeId: 'EN_04', // Escapista bloquejada com a destacada (exemple visual)
                permanent: false,
                fins: null // S'assigna dinàmicament a +5 dies en startPreviewMode
            }
        }
    },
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

    // Sincronitza les insígnies curriculars oficials atorgades pel professorat als grups de FG i BCE
    syncOfficialBadges() {
        if (!Array.isArray(this.students)) return;
        let modified = false;

        const allOfficials = [...OFFICIAL_FG_BADGES, ...OFFICIAL_BCE_BADGES];
        allOfficials.forEach(official => {
            // Cercar si l'alumne ja existeix (per coincidència dels termes clau del nom)
            const student = this.students.find(s => {
                if (s.isVirtualDemo) return false;
                const norm = (s.nomReal || s.alies || '')
                    .toLowerCase()
                    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                return official.pattern.every(word => norm.includes(word));
            });

            if (student) {
                student.insignies = student.insignies || [];
                let studentModified = false;
                official.badges.forEach(bId => {
                    if (!student.insignies.includes(bId)) {
                        student.insignies.push(bId);
                        studentModified = true;
                    }
                });

                // Assegurar que els punts XP reflecteixen com a mínim les seues insígnies
                const badgePts = this.getStudentBadgePoints(student);
                if ((student.punts || 0) < badgePts) {
                    student.punts = badgePts;
                    studentModified = true;
                }
                if (studentModified) modified = true;
            } else {
                // Si encara no està creat a la base de dades local, afegir-lo com a alumne oficial
                this.students.push({
                    id: official.id,
                    nomReal: official.nomReal,
                    nia: official.nia || ('108220' + official.id.replace('s-fg-', '')),
                    password: 'ies1234',
                    pin: '1234',
                    alies: '',
                    classeId: official.classeId,
                    grupId: official.grupId,
                    avatar: official.avatar || 'robot-1',
                    onboardingCompletat: false,
                    punts: official.badges.length * 50,
                    punts_aules: official.badges.length * 50,
                    insignies: [...official.badges],
                    mecaStats: { maxLevel: 0, records: {} }
                });
                modified = true;
            }
        });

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
            { id: 'BEN_EXPOSICIO', nom: 'Triar l\'ordre d\'exposició (Bloc 4)', descripcio: 'Decideix si vols presentar el teu treball de presentacions dels primers o dels últims davant la classe.', icona: '🎤', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 8 },
            { id: 'BEN_TECNIC', nom: 'Tècnic / Ajudant oficial de l\'aula', descripcio: 'Rol especial durant una sessió per ajudar companys o gestionar el projector i la pissarra digital.', icona: '🛠️', cost_monedes: 1, tipus: 'individual', actiu: true, ordre: 9 },
            { id: 'BEN_KAHOOT', nom: 'Proposar una partida de Kahoot', descripcio: 'Sol·licita una partida especial de Kahoot per a repassar el tema amb tota la classe.', icona: '🏆', cost_monedes: 2, tipus: 'classe', actiu: true, ordre: 10 },
            { id: 'BEN_TEMA_KAHOOT', nom: 'Escollir la temàtica del Kahoot', descripcio: 'Decideix de quin tema divertit (videojocs, cinema, esports, curiositats...) serà la pròxima partida de Kahoot.', icona: '🎯', cost_monedes: 2, tipus: 'classe', actiu: true, ordre: 11 },
            { id: 'BEN_JOCS', nom: 'Temps extra de jocs educatius', descripcio: 'Gaudeix de 10 minuts de jocs digitals educatius al final de la sessió en acabar la faena.', icona: '🎮', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 12 },
            { id: 'BEN_COMODI', nom: 'Comodí de revisió prèvia', descripcio: 'Revisió prèvia ràpida del professor abans d\'entregar una tasca d\'Aules per a polir detalls i pujar nota.', icona: '✨', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 13 },
            { id: 'BEN_AVATAR_VIP', nom: 'Títol personalitzat al Rànquing', descripcio: 'Afegeix una etiqueta o títol personalitzat exclusiu al costat del teu àlies al Rànquing de la classe.', icona: '👑', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 14 },
            { id: 'BEN_REDEMPCIO', nom: 'Redempció d\'incidència lleu', descripcio: 'Retira una insígnia negativa lleu del registre de convivència després d\'una setmana de bona actitud.', icona: '🕊️', cost_monedes: 2, tipus: 'individual', actiu: true, ordre: 15 },
            { id: 'BEN_PUNT_EXTRA', nom: '+1 punt en una pràctica concreta', descripcio: 'Suma +1 punt extra a la nota d\'una pràctica d\'Aules (màxim 10, màxim 1 vegada per tasca).', icona: '📈', cost_monedes: 3, tipus: 'individual', actiu: true, ordre: 16 },
            { id: 'BEN_JOCS_CLASSE', nom: '10 minuts de jocs per a TOTA la classe', descripcio: 'Premi cooperatiu: desbloqueja 10 minuts finals de jocs digitals educatius per a tot el grup en acabar la faena.', icona: '🕹️', cost_monedes: 3, tipus: 'classe', actiu: true, ordre: 17 }
        ];
        if (localStorage.getItem('rdr_beneficis_v3')) {
            const saved = localStorage.getItem('rdr_beneficis_cataleg');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length >= defaultBeneficis.length) return parsed;
                } catch(e) {}
            }
        }
        localStorage.setItem('rdr_beneficis_v3', 'true');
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
            'BCE': { reptesOberts: [...defaultReptes], mecanografiaOberta: false, mecaMaxLevel: 0, botigaOberta: true },
            'FG': { reptesOberts: [...defaultReptes], mecanografiaOberta: false, mecaMaxLevel: 0, botigaOberta: true },
            'AD': { reptesOberts: [...defaultReptes], mecanografiaOberta: false, mecaMaxLevel: 0, botigaOberta: true }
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
        if (classeId && this.classConfig[classeId] && Array.isArray(this.classConfig[classeId].tasquesPassades)) {
            return this.classConfig[classeId].tasquesPassades.includes(tascaId);
        }
        return this.tasquesPassades.includes(tascaId);
    }

    toggleTascaPassada(tascaId, classeId = null) {
        if (classeId && this.classConfig[classeId]) {
            if (!Array.isArray(this.classConfig[classeId].tasquesPassades)) {
                this.classConfig[classeId].tasquesPassades = [...this.tasquesPassades];
            }
            const list = this.classConfig[classeId].tasquesPassades;
            const idx = list.indexOf(tascaId);
            if (idx >= 0) list.splice(idx, 1);
            else list.push(tascaId);
            this.saveClassConfig();
        } else {
            const idx = this.tasquesPassades.indexOf(tascaId);
            if (idx >= 0) this.tasquesPassades.splice(idx, 1);
            else this.tasquesPassades.push(tascaId);
            this.saveTasquesPassades();
        }
        this.notify();
    }

    setBlocTasquesPassades(blocCurt, passat = true, classeId = null, includeWeb = false) {
        let blocTaskIds = CURRICULAR_TASKS.filter(t => t.blocCurt === blocCurt).map(t => t.id);
        if (blocCurt === 'B1' && !includeWeb) {
            // A B1, per defecte només les 12 tasques d'Aules (el Tour i l'Escape Room són propis de la web)
            blocTaskIds = blocTaskIds.filter(id => id !== 'B1_R0' && id !== 'B1_FINAL');
        }
        let list = this.tasquesPassades;
        if (classeId && this.classConfig[classeId]) {
            if (!Array.isArray(this.classConfig[classeId].tasquesPassades)) {
                this.classConfig[classeId].tasquesPassades = [...this.tasquesPassades];
            }
            list = this.classConfig[classeId].tasquesPassades;
        }

        blocTaskIds.forEach(id => {
            const idx = list.indexOf(id);
            if (passat && idx === -1) list.push(id);
            else if (!passat && idx >= 0) list.splice(idx, 1);
        });

        if (classeId && this.classConfig[classeId]) {
            this.saveClassConfig();
        } else {
            this.saveTasquesPassades();
        }
        this.notify();
    }

    setTasquesPassadesFinsA(tascaId, classeId = null) {
        const allIds = CURRICULAR_TASKS.map(t => t.id);
        const targetIdx = allIds.indexOf(tascaId);
        if (targetIdx === -1) return;

        const newPassed = allIds.slice(0, targetIdx + 1);
        if (classeId && this.classConfig[classeId]) {
            this.classConfig[classeId].tasquesPassades = newPassed;
            this.saveClassConfig();
        } else {
            this.tasquesPassades = newPassed;
            this.saveTasquesPassades();
        }
        this.notify();
    }

    restoreSession() {
        const savedStudent = localStorage.getItem('rdr_session_student');
        if (savedStudent) {
            try {
                const s = JSON.parse(savedStudent);
                // Buscar l'estat actualitzat de l'alumne
                const found = this.students.find(st => st.id === s.id || (st.nia && s.nia && st.nia === s.nia));
                if (found) {
                    this.currentStudent = found;
                    this.checkAndAwardLevelCoins(this.currentStudent);
                }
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
                    // En mode professor, netejar qualsevol sessió residual d'alumne
                    this.currentStudent = null;
                    localStorage.removeItem('rdr_session_student');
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

            // Carregar catàleg d'insígnies i sincronitzar estat activa/inactiva de Supabase
            const cloudInsignies = await supabaseManager.getInsigniesCataleg();
            if (Array.isArray(cloudInsignies) && cloudInsignies.length > 0) {
                this.inactiveBadges = cloudInsignies
                    .filter(b => b.activa === false)
                    .map(b => b.id);
                this.saveInactiveBadges();
            }

            // Sincronitzar el catàleg oficial d'insígnies amb Supabase (respectant inactives)
            await supabaseManager.syncCatalegInsignies(INSIGNIES);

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
                this.classConfig = cloudConfig;
                this.saveClassConfig();
                const refClasse = (this.previewStudent && this.previewStudent.classeId) ||
                    (this.currentStudent && this.currentStudent.classeId) || 'BCE';
                if (cloudConfig[refClasse] && typeof cloudConfig[refClasse].mecaMaxLevel === 'number') {
                    this.mecaMaxUnlockedLevel = cloudConfig[refClasse].mecaMaxLevel;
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

    // Gestió d'estat de Convivència (avisos progressius 1/5..5/5 i bloqueig temporal/permanent de destacada)
    getStudentConvivencia(student) {
        if (!student || !student.escapeEstat || !student.escapeEstat._convivencia) {
            return { avisos: {}, destacadaBloquejada: null };
        }
        const c = student.escapeEstat._convivencia;
        return {
            avisos: (c.avisos && typeof c.avisos === 'object') ? c.avisos : {},
            destacadaBloquejada: c.destacadaBloquejada || null
        };
    }

    ensureStudentConvivencia(student) {
        if (!student.escapeEstat || typeof student.escapeEstat !== 'object') {
            student.escapeEstat = {};
        }
        if (!student.escapeEstat._convivencia || typeof student.escapeEstat._convivencia !== 'object') {
            student.escapeEstat._convivencia = { avisos: {}, destacadaBloquejada: null };
        }
        if (!student.escapeEstat._convivencia.avisos) {
            student.escapeEstat._convivencia.avisos = {};
        }
        return student.escapeEstat._convivencia;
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
            if (!student.escapeEstat || typeof student.escapeEstat !== 'object') {
                student.escapeEstat = {};
            }
            if (!cleanVip) {
                delete student.escapeEstat._titolVip;
            } else {
                const prev = student.escapeEstat._titolVip || {};
                student.escapeEstat._titolVip = {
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
            setTimeout(() => this.pollTeacherPurchases(), 400);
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

        student.insignies.push(badgeId);
        const puntsChange = badge.punts || 0;
        student.punts = Math.max(0, (student.punts || 0) + puntsChange);

        // Si és una penalització directa, bloquejar-la com a insígnia destacada (7 dies o tot el curs per El Troll)
        if (badge.categoria === 'PENALITZACIO') {
            this.applyForcedPenaltyLock(student, badge);
        }

        // Recompensa automàtica de Monedes Digitals (CiberCoins)
        const monedesChange = badge.monedes || 0;
        if (monedesChange > 0) {
            student.monedes = (student.monedes || 0) + monedesChange;
            student.monedesAcumulades = (student.monedesAcumulades || 0) + monedesChange;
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
            localStorage.setItem('rdr_session_student', JSON.stringify(this.currentStudent));
        }
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;
        supabaseManager.saveAlumne(student);
        supabaseManager.saveAlumneInsignia(student.id, badgeId, {
            origen: badge.categoria === 'PENALITZACIO' ? 'convivencia' : (badge.categoria.startsWith('KAHOOT') ? 'kahoot' : 'manual'),
            puntsXp: puntsChange,
            atorgadaPer: teacherId,
            motiu: badge.nom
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
        if (monedesChange > 0) {
            supabaseManager.registrarMovimentMonedes(
                student.id,
                monedesChange,
                'insignia',
                `Recompensa insígnia: ${badge.nom}`,
                badgeId,
                teacherId
            );
        }
        // Comprovar si l'alumne assoleix el Trofeu Platí (100% de les insígnies actives del curs)
        if (badgeId !== 'TROFEU_PLATI' && badge.categoria !== 'PENALITZACIO') {
            this.checkAndAwardPlatinumBadge(student);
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

        // Descomptar monedes atorgades si la insígnia en donava
        const monedesChange = badge.monedes || 0;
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
        const monedesChange = badge.monedes || 0;
        const teacherId = this.currentTeacher ? this.currentTeacher.id : null;

        studentIds.forEach(sId => {
            const student = this.students.find(s => s.id === sId);
            if (!student) return;

            student.insignies = student.insignies || [];
            const hasBadge = student.insignies.includes(badgeId);

            if (!isRevoke && !hasBadge) {
                student.insignies.push(badgeId);
                student.punts = Math.max(0, (student.punts || 0) + puntsChange);
                if (monedesChange > 0) {
                    student.monedes = (student.monedes || 0) + monedesChange;
                    student.monedesAcumulades = (student.monedesAcumulades || 0) + monedesChange;
                }
                student.punts_aules = this.getStudentBadgePoints(student);
                student.puntsAules = student.punts_aules;

                supabaseManager.saveAlumne(student);
                supabaseManager.saveAlumneInsignia(student.id, badgeId, {
                    origen: badge.categoria === 'PENALITZACIO' ? 'convivencia' : (badge.categoria.startsWith('KAHOOT') ? 'kahoot' : 'manual'),
                    puntsXp: puntsChange,
                    atorgadaPer: teacherId,
                    motiu: badge.nom
                });
                if (puntsChange !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, badge.categoria === 'PENALITZACIO' ? 'convivencia' : 'insignia', puntsChange, `Insígnia en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                if (monedesChange > 0) {
                    supabaseManager.registrarMovimentMonedes(student.id, monedesChange, 'insignia', `Recompensa insígnia en bloc: ${badge.nom}`, badgeId, teacherId);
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
                if (monedesChange > 0) {
                    student.monedes = Math.max(0, (student.monedes || 0) - monedesChange);
                    student.monedesAcumulades = Math.max(0, (student.monedesAcumulades || 0) - monedesChange);
                }
                student.punts_aules = this.getStudentBadgePoints(student);
                student.puntsAules = student.punts_aules;

                supabaseManager.saveAlumne(student);
                supabaseManager.deleteAlumneInsignia(student.id, badgeId);
                if (puntsChange !== 0) {
                    supabaseManager.registrarMovimentPunts(student.id, 'ajust_docent', -puntsChange, `Retirada en bloc: ${badge.nom}`, badgeId, teacherId);
                }
                if (monedesChange > 0) {
                    supabaseManager.registrarMovimentMonedes(student.id, -monedesChange, 'ajust_docent', `Retirada en bloc: ${badge.nom}`, badgeId, teacherId);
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

    // Comprova si estem en mode previsualització/simulació (mai guarda canvis reals ni toca Supabase)
    isPreviewSimulation() {
        return !!(this.previewStudent || (this.currentStudent && this.currentStudent.isVirtualDemo));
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
                mecaStats: JSON.parse(JSON.stringify(VIRTUAL_DEMO_STUDENT.mecaStats)),
                escapeEstat: {
                    _convivencia: {
                        avisos: { 'EN_06': 3, 'EN_02': 2 },
                        destacadaBloquejada: {
                            badgeId: 'EN_04',
                            permanent: false,
                            fins: new Date(Date.now() + 5 * 86400000).toISOString(),
                            atorgatEl: new Date().toISOString()
                        }
                    }
                }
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

    // Rècord de mecanografia (atorga XP 1 SOLA vegada per nivell superat i bloqueja nivells tancats)
    recordMecanografia(llicoId, ppm, precisio, puntsGuanyats) {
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
        if (precisio === 100) autoCandidates.push('MEC_04');
        if (ppm >= 40 && precisio >= 95) autoCandidates.push('MEC_05');

        const newBadges = [];
        autoCandidates.forEach(bId => {
            if (!this.isBadgeActive(bId)) return;
            if (this.currentStudent.insignies.includes(bId)) return;
            const bObj = INSIGNIES.find(b => b.id === bId);
            if (!bObj) return;
            this.currentStudent.insignies.push(bId);
            if (!Array.isArray(this.currentStudent.insigniesNotificades)) this.currentStudent.insigniesNotificades = [];
            if (!this.currentStudent.insigniesNotificades.includes(bId)) this.currentStudent.insigniesNotificades.push(bId);
            if (bObj.punts > 0) {
                this.currentStudent.punts = (this.currentStudent.punts || 0) + bObj.punts;
            }
            if (bObj.monedes > 0) {
                this.currentStudent.monedes = (this.currentStudent.monedes || 0) + bObj.monedes;
                this.currentStudent.monedesAcumulades = (this.currentStudent.monedesAcumulades || 0) + bObj.monedes;
            }
            newBadges.push(bObj);
            if (!isSim) {
                supabaseManager.saveAlumneInsignia(this.currentStudent.id, bId, { motiu: `Automàtica Mecanografia (${llicoId})` });
                if (bObj.punts > 0) {
                    supabaseManager.registrarMovimentPunts(this.currentStudent.id, 'insignia', bObj.punts, `Insígnia automàtica: ${bObj.nom}`, bId);
                }
                if (bObj.monedes > 0) {
                    supabaseManager.registrarMovimentMonedes(this.currentStudent.id, bObj.monedes, 'insignia', `Insígnia automàtica: ${bObj.nom}`, bId);
                }
            }
        });

        if (isSim) {
            sound.playSuccess();
            this.notify();
            return { awardedPoints, alreadyCompleted, blocked: false, newBadges };
        }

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
        if (beneficiId === 'BEN_PACK_AVATARS_1' && this.hasStudentUnlockedBenefici(student.id, beneficiId)) {
            return { ok: false, error: 'Ja tens este Pack de 6 Avatars desbloquejat! Pots triar-los des del teu avatar a la barra superior.' };
        }
        if (beneficiId === 'BEN_AVATAR_VIP' && this.hasStudentUnlockedBenefici(student.id, beneficiId)) {
            return { ok: false, error: 'Ja tens el Títol Personalitzat desbloquejat! Pots configurar-lo des del teu perfil a la barra superior.' };
        }
        const benefici = this.beneficisCataleg.find(b => b.id === beneficiId && b.actiu !== false);
        if (!benefici) return { ok: false, error: 'Benefici no disponible al catàleg' };

        const cost = benefici.cost_monedes || 1;
        if ((student.monedes || 0) < cost) {
            return { ok: false, error: `No tens prou monedes (necessites ${cost} 🪙 i en tens ${student.monedes || 0}).` };
        }

        // En mode previsualització / simulació: simular la compra NOMÉS en memòria (mai toca Supabase ni l'alumne real)
        if (isSim) {
            student.monedes -= cost;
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
            return { ok: true, isPreview: true, adquisicio: previewRecord, benefici };
        }

        student.monedes -= cost;
        this._lastLocalStudentSaveAt = Date.now();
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

        await supabaseManager.saveAlumne(student);
        supabaseManager.registrarMovimentMonedes(student.id, -cost, 'bescanvi', `Benefici: ${benefici.nom}`, beneficiId);
        sound.playBadge();
        this.notify();
        return { ok: true, isPreview: false, adquisicio: cloudRecord || localRecord, benefici };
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

    // Obtindre el Títol VIP actiu d'un alumne (emmagatzemat a escapeEstat._titolVip)
    getStudentTitolVip(student) {
        if (!student || !student.escapeEstat || !student.escapeEstat._titolVip) return null;
        const raw = student.escapeEstat._titolVip;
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

        if (!this.currentStudent.escapeEstat || typeof this.currentStudent.escapeEstat !== 'object') {
            this.currentStudent.escapeEstat = {};
        }

        if (!cleanText) {
            delete this.currentStudent.escapeEstat._titolVip;
        } else {
            this.currentStudent.escapeEstat._titolVip = {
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
            this.students[idx].escapeEstat = JSON.parse(JSON.stringify(this.currentStudent.escapeEstat));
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

const state = new AppState();

    // -------------------------------------------------------------
    // 7.1 NAVBAR
    // -------------------------------------------------------------
// Barra de navegació principal

function renderNavbar() {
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

    // -------------------------------------------------------------
    // 7.2 DASHBOARD
    // -------------------------------------------------------------
// Tauler principal de l'alumnat (Mapa de la Missió) amb disseny per Pestanyes (Estil PIAR)

function renderDashboard() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const progress = student ? (state.progress[student.id] || {}) : {};
    const lvl = getLevelForXP(student ? student.punts : 0);

    // Determinar dinàmicament el Bloc Actiu (per defecte sempre Bloc 1 de moment, com ha demanat el professor)
    const activeBlocId = (() => {
        // En mode professor o si es consulta la classe, mirar la configuració real d'obertura de reptes de l'aula
        const classeId = (state.currentStudent && state.currentStudent.classeId) || (state.previewStudent && state.previewStudent.classeId) || 'BCE';
        const config = state.classConfig ? state.classConfig[classeId] : null;
        if (config && Array.isArray(config.reptesOberts) && config.reptesOberts.length > 0) {
            for (let i = BLOCS.length - 1; i >= 0; i--) {
                const b = BLOCS[i];
                // Ignorar Tour Virtual i Escape Room de B1 per a determinar el bloc curricular actiu
                if (b.reptes && b.reptes.some(r => config.reptesOberts.includes(r.id) && r.id !== 'B1_R0' && r.id !== 'B1_FINAL')) {
                    return b.id;
                }
            }
        }
        return 'B1';
    })();

    // Pestanya activa de blocs (per defecte sempre ha d'eixir el Bloc 1 de moment)
    if (!state.activeBlocTab) {
        state.activeBlocTab = 'B1';
    }
    const currentBlocTab = state.activeBlocTab || 'B1';

    // Càlcul d'estadístiques globals
    let totalReptesCompletats = 0;
    Object.values(progress).forEach(p => {
        if (p.completat) totalReptesCompletats++;
    });

    // Detectar el repte actiu de hui (estil PIAR / Gerard)
    const bloc1 = BLOCS.find(b => b.id === 'B1');
    const blocAct = BLOCS.find(b => b.id === activeBlocId) || bloc1;
    
    let activeRepteHui = null;
    let heroBlocTitol = `${blocAct.titol}`;
    let heroBadgeText = 'Repte Actiu a l\'Aula';
    let heroButtonText = 'Començar el Repte de hui 🚀';
    
    const tourProg = progress['B1_R0'];
    const escapeProg = progress['B1_FINAL'];

    if ((!tourProg || !tourProg.completat) && state.isRepteUnlocked('B1_R0')) {
        activeRepteHui = bloc1?.reptes.find(r => r.id === 'B1_R0');
        heroBlocTitol = 'Bloc 1: Identitat Digital';
        heroBadgeText = 'Pas 1: Benvinguda (+25 XP)';
        heroButtonText = 'Començar el Tour Virtual 🚀';
    } else if ((!escapeProg || !escapeProg.completat) && state.isRepteUnlocked('B1_FINAL')) {
        activeRepteHui = bloc1?.reptes.find(r => r.id === 'B1_FINAL');
        heroBlocTitol = 'Bloc 1: Missió Especial';
        heroBadgeText = 'Pas 2: Escape Room (+50 XP)';
        heroButtonText = 'Entrar a l\'Escape Room 🚀';
    } else {
        if (blocAct && blocAct.reptes) {
            activeRepteHui = blocAct.reptes.find(r => state.isRepteUnlocked(r.id) && !(progress[r.id] && progress[r.id].completat));
            if (!activeRepteHui) {
                activeRepteHui = blocAct.reptes.find(r => state.isRepteUnlocked(r.id));
            }
        }
        if (!activeRepteHui) {
            for (const b of BLOCS) {
                const candidate = b.reptes?.find(r => state.isRepteUnlocked(r.id) && !(progress[r.id] && progress[r.id].completat));
                if (candidate) {
                    activeRepteHui = candidate;
                    heroBlocTitol = b.titol;
                    break;
                }
            }
        }
        if (!activeRepteHui) {
            for (const b of BLOCS) {
                const candidate = b.reptes?.find(r => state.isRepteUnlocked(r.id));
                if (candidate) {
                    activeRepteHui = candidate;
                    heroBlocTitol = b.titol;
                    break;
                }
            }
        }
        if (activeRepteHui) {
            const isCompleted = progress[activeRepteHui.id] && progress[activeRepteHui.id].completat;
            heroBlocTitol = heroBlocTitol || blocAct.titol;
            heroBadgeText = isCompleted ? 'Repte Superat (Revisió)' : 'Repte Actiu a l\'Aula';
            heroButtonText = isCompleted ? 'Revisar Repte ➔' : `Començar ${activeRepteHui.titol} 🚀`;
        }
    }

    const isRepteHuiCompleted = activeRepteHui && progress[activeRepteHui.id] && progress[activeRepteHui.id].completat;

    // Obtenir el bloc seleccionat per la pestanya
    const activeBloc = BLOCS.find(b => b.id === currentBlocTab) || BLOCS[0]; // fallback a Bloc 1

    // Renderitzar els reptes del bloc seleccionat
    const hasUnlockedInBloc = activeBloc.reptes.some(r => state.isRepteUnlocked(r.id));
    const reptesHtml = activeBloc.reptes.map(repte => {
        const isUnlocked = state.isRepteUnlocked(repte.id);
        const userProg = progress[repte.id];
        const isCompleted = userProg && userProg.completat;
        const puntsGuanyats = userProg ? userProg.punts : 0;

        let badgeHtml = '';
        let cardClass = '';

        if (isCompleted) {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-600/50 shadow-sm">
                    ✓ Superat (+${puntsGuanyats} XP)
                </span>
            `;
            cardClass = 'border-emerald-600/40 bg-slate-900/90 hover:border-emerald-500/80 hover:shadow-emerald-950/30';
        } else if (isUnlocked) {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-950/80 text-blue-300 border border-blue-600/50">
                    ⚡ Disponible (+${repte.punts} XP)
                </span>
            `;
            cardClass = 'border-blue-600/40 bg-slate-900/90 hover:border-blue-500 hover:shadow-blue-950/50';
        } else {
            badgeHtml = `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
                    🔒 Pendent d'obrir pel professor
                </span>
            `;
            cardClass = 'border-slate-800 bg-slate-900/40 opacity-70 cursor-not-allowed';
        }

        return `
            <div class="repte-card relative p-5 rounded-2xl border transition-all duration-200 shadow-lg flex flex-col justify-between ${cardClass}">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400">
                            Repte ${repte.numero || ''}
                        </span>
                        ${badgeHtml}
                    </div>
                    <h4 class="text-base sm:text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                        ${repte.titol}
                    </h4>
                    <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        ${repte.descripcio}
                    </p>
                </div>

                <div class="mt-auto pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span class="text-xs font-black text-amber-400 flex items-center gap-1">
                        🏆 +${repte.puntsTotals || (repte.id && repte.id.startsWith('B2_') ? 75 : (repte.id && repte.id.startsWith('B3_') ? 125 : (repte.id === 'B4_P2' ? 325 : (repte.id === 'B4_P1' ? 125 : (repte.id && repte.id.startsWith('B5_') ? 325 : (repte.punts || 50))))))} XP
                    </span>
                    ${isUnlocked ? `
                        <button data-repte-id="${repte.id}" class="btn-start-repte px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-md ${isCompleted ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/50' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/20 hover:scale-105'}">
                            ${isCompleted ? 'Revisar / Repetir' : 'Començar Repte 🚀'}
                        </button>
                    ` : `
                        <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed">
                            Bloquejat
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join('');

    // Càlcul del seguiment de les 28 tasques curriculars de l'alumne
    const unlockedBadges = student ? state.getStudentBadges(student.id) : [];
    const studentClasseId = student ? student.classeId : null;
    const tasksProgress = CURRICULAR_TASKS.map(task => {
        const isDone = unlockedBadges.includes(task.id);
        const isPast = state.isTascaPassada(task.id, studentClasseId);
        let status = 'pending'; // 'done', 'failed', 'pending'
        if (isDone) {
            status = 'done';
        } else if (isPast) {
            status = 'failed';
        }
        return {
            ...task,
            isDone,
            isPast,
            status
        };
    });
    const completedTasksCount = tasksProgress.filter(t => t.status === 'done').length;
    const failedTasksCount = tasksProgress.filter(t => t.status === 'failed').length;
    const pendingTasksCount = tasksProgress.filter(t => t.status === 'pending').length;
    const totalTasksCount = CURRICULAR_TASKS.length;
    const pctTasks = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

    // Resum per Blocs
    const b1Tasks = tasksProgress.filter(t => t.blocCurt === 'B1');
    const b2Tasks = tasksProgress.filter(t => t.blocCurt === 'B2');
    const b3Tasks = tasksProgress.filter(t => t.blocCurt === 'B3');
    const b4Tasks = tasksProgress.filter(t => t.blocCurt === 'B4');
    const b5Tasks = tasksProgress.filter(t => t.blocCurt === 'B5');

    const b1Done = b1Tasks.filter(t => t.isDone).length;
    const b2Done = b2Tasks.filter(t => t.isDone).length;
    const b3Done = b3Tasks.filter(t => t.isDone).length;
    const b4Done = b4Tasks.filter(t => t.isDone).length;
    const b5Done = b5Tasks.filter(t => t.isDone).length;

    const tasksPanelHtml = `
        <div class="mb-8 p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl relative overflow-hidden">
            <!-- Capçalera del Panell -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                        📋
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="text-base sm:text-lg font-black text-white">
                                Seguiment de Tasques Curriculars
                            </h3>
                            <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/50">
                                28 Tasques Oficials
                            </span>
                        </div>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Barra d'estat interactiva (estil Aules). Passa el ratolí per cada casella per a veure el nom i l'estat de cada tasca:
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <span class="text-xs text-slate-300 font-bold">
                        <strong class="text-emerald-400 font-black">${completedTasksCount}</strong> / ${totalTasksCount} superades
                    </span>
                    <span class="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-sm font-black ${pctTasks >= 80 ? 'text-emerald-400' : (pctTasks >= 50 ? 'text-amber-400' : 'text-blue-400')}">
                        ${pctTasks}%
                    </span>
                </div>
            </div>

            <!-- La Barra de 28 caselles (estil Moodle / Aules) -->
            <div class="flex items-center gap-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80 shadow-inner overflow-x-auto scrollbar-thin">
                <div class="flex items-center gap-1 sm:gap-1.5 flex-1 min-w-[560px]">
                    ${tasksProgress.map((t, idx) => {
                        let cellClass = '';
                        let cellIcon = '';
                        let titleStatus = '';
                        if (t.status === 'done') {
                            cellClass = 'bg-[#5cb85c] hover:bg-[#4cae4c] text-white border border-emerald-400/80 shadow-sm';
                            cellIcon = '✓';
                            titleStatus = '✓ Superada';
                        } else if (t.status === 'failed') {
                            cellClass = 'bg-[#c9302c] hover:bg-[#d9534f] text-white border border-rose-500/80 shadow-sm';
                            cellIcon = '✗';
                            titleStatus = '✗ No superada (Tasca passada a Aules)';
                        } else {
                            cellClass = 'bg-[#004b87] hover:bg-[#003b6b] text-blue-300/40 border border-blue-900/60';
                            cellIcon = '';
                            titleStatus = '⏳ Pendent (Tasca futura)';
                        }
                        return `
                            <div 
                                data-task-idx="${idx}"
                                data-task-id="${t.id}"
                                data-task-nom="${t.nom}"
                                data-task-bloc="${t.bloc}"
                                data-task-xp="${t.xp}"
                                data-task-done="${t.isDone ? '1' : '0'}"
                                data-task-status="${t.status}"
                                title="${t.nom} (${t.bloc} • ${t.xp} XP) - ${titleStatus}"
                                class="task-cell flex-1 h-8 sm:h-9 rounded-md flex items-center justify-center text-xs font-black cursor-pointer transition-all duration-200 hover:scale-110 hover:z-10 ${cellClass}"
                            >
                                ${cellIcon}
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="text-base sm:text-lg font-black text-white shrink-0 pl-2 border-l border-slate-800 font-mono">
                    ${pctTasks}%
                </div>
            </div>

            <!-- Fila interactiva de detall (mostra la tasca seleccionada o hovered) -->
            <div id="task-detail-strip" class="mt-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="text-slate-500 font-bold shrink-0">ℹ️ Tasca:</span>
                    <span id="task-detail-title" class="font-bold text-slate-300 truncate">Passa el ratolí per una casella per a veure els seus detalls</span>
                </div>
                <div class="flex items-center gap-3 text-[11px] shrink-0">
                    <span class="flex items-center gap-1 text-emerald-400 font-semibold" title="Tasques aprovades amb qualificació >= 5">
                        <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Superada (${completedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-rose-400 font-semibold" title="Tasques vençudes a Aules no aconseguides">
                        <span class="w-3 h-3 rounded bg-[#c9302c] inline-block border border-rose-500"></span> No superada (${failedTasksCount})
                    </span>
                    <span class="flex items-center gap-1 text-blue-300 font-semibold" title="Tasques de pròximes sessions">
                        <span class="w-3 h-3 rounded bg-[#004b87] inline-block border border-blue-900"></span> Pendent (${pendingTasksCount})
                    </span>
                </div>
            </div>

            <!-- Mini desglossament per blocs -->
            <div class="mt-3 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span class="font-bold text-slate-300">Progrés per blocs curriculars:</span>
                <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b1Done === 14 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 1:</strong> ${b1Done}/14
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b2Done === 7 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 2:</strong> ${b2Done}/7
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b3Done === 4 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 3:</strong> ${b3Done}/4
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b4Done === 2 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 4:</strong> ${b4Done}/2
                    </span>
                    <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 ${b5Done === 1 ? 'text-emerald-400 border-emerald-800' : 'text-slate-300'}">
                        <strong>Bloc 5:</strong> ${b5Done}/1
                    </span>
                </div>
            </div>
        </div>
    `;

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Capçalera Hero -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 p-6 sm:p-10 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/40 text-blue-300 text-xs font-bold mb-3">
                            <span>🎮</span> Plataforma Interactiva de 1r d'ESO
                        </div>
                        <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                            ${student ? `Hola, <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">${student.alies}</span>! 🚀` : 'Benvingut/da a la Missió Digital! 🚀'}
                        </h1>
                        <p class="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl leading-relaxed">
                            Supera cadascun dels reptes interactius sobre dispositius digitals, xarxes, buscadors i seguretat. Guanya punts d'experiència (XP) i converteix-te en un ciutadà digital responsable!
                        </p>
                    </div>

                    <!-- Targeta destacada de Rang i Nivell d'XP -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-inner w-full lg:w-auto min-w-[300px]">
                        <div class="relative flex-shrink-0">
                            <img src="${lvl.imatge}" alt="${lvl.nom}" class="w-14 h-14 rounded-2xl object-cover border-2 border-slate-700 shadow-md" />
                            <span class="absolute -bottom-1 -right-1 text-[10px] font-black px-1.5 py-0.2 rounded-full ${lvl.colorBadge} border border-slate-700 shadow-sm">
                                ${lvl.codi}
                            </span>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-black uppercase tracking-wider text-slate-400">Nivell Actual</span>
                                <span class="text-xs font-extrabold text-amber-400">⚡ ${student ? student.punts : 0} XP</span>
                            </div>
                            <span class="text-sm sm:text-base font-black text-white truncate">${lvl.nom}</span>
                            
                            <!-- Barra de càrrega d'XP cap al següent nivell -->
                            <div class="w-full bg-slate-950 rounded-full h-2 mt-1.5 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-2 rounded-full transition-all duration-500" style="width: ${lvl.percentatgeProgres}%"></div>
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1 font-semibold truncate">
                                ${lvl.missatgeProgres}
                            </span>
                            <button id="btn-hero-vitrina" class="mt-2 text-[11px] font-extrabold text-cyan-300 hover:text-cyan-100 flex items-center gap-1 transition">
                                <span>🏅</span> Veure la teua Vitrina d'Insígnies ➔
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Banner Acció Immediata Hero (Estil PIAR / Gerard) -->
                ${activeRepteHui ? `
                    <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-cyan-950/40 border border-blue-500/30 p-4 sm:p-5 rounded-2xl shadow-lg">
                        <div class="flex items-center gap-3.5">
                            <div class="w-12 h-12 rounded-2xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-2xl shadow-inner flex-shrink-0">
                                🎯
                            </div>
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                                        ${heroBadgeText}
                                    </span>
                                    <span class="text-xs text-slate-400 font-semibold">${heroBlocTitol}</span>
                                </div>
                                <h3 class="text-base sm:text-lg font-black text-white mt-0.5">
                                    ${activeRepteHui.numero !== undefined ? `Repte ${activeRepteHui.numero}: ` : ''}${activeRepteHui.titol}
                                </h3>
                                <p class="text-xs text-slate-300 mt-0.5">
                                    ${isRepteHuiCompleted ? '✓ Ja l\'has completat! Pots revisar les teues respostes o practicar mecanografia.' : activeRepteHui.descripcio}
                                </p>
                            </div>
                        </div>
                        <button data-repte-id="${activeRepteHui.id}" class="btn-start-repte w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-black text-sm rounded-xl shadow-lg shadow-blue-500/30 hover:scale-105 transition-all whitespace-nowrap flex items-center justify-center gap-2">
                            <span>${isRepteHuiCompleted ? 'Revisar Repte ➔' : heroButtonText}</span>
                        </button>
                    </div>
                ` : `
                    <div class="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800/80 p-4 sm:p-5 rounded-2xl">
                        <div class="flex items-center gap-3.5">
                            <div class="w-12 h-12 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center text-2xl flex-shrink-0">
                                🔒
                            </div>
                            <div>
                                <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                                    Reptes d'aula en pausa
                                </span>
                                <h3 class="text-sm sm:text-base font-bold text-slate-300 mt-1">
                                    L'Escape Room i els reptes estan bloquejats pel docent
                                </h3>
                                <p class="text-xs text-slate-400 mt-0.5">
                                    El professor obrirà l'accés des del panell de control quan siga el moment de començar a classe.
                                </p>
                            </div>
                        </div>
                    </div>
                `}

                <!-- Banner Fast-Finisher: Mecanografia -->
                <div class="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-amber-950/20 border border-amber-900/30 p-3 sm:p-4 rounded-2xl">
                    <div class="flex items-center gap-3">
                        <span class="text-2xl">⌨️</span>
                        <div>
                            <h4 class="text-xs sm:text-sm font-black text-amber-200">
                                Has acabat prompte la tasca de hui a classe?
                            </h4>
                            <p class="text-[11px] sm:text-xs text-amber-300/70">
                                Entra al <strong>Gimnàs de Mecanografia</strong> per a practicar la velocitat amb els dits i sumar punts extra per al rànquing.
                            </p>
                        </div>
                    </div>
                    <button id="btn-hero-mecanografia" class="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all hover:scale-105 whitespace-nowrap">
                        Practicar Mecanografia ➔
                    </button>
                </div>
            </div>

            <!-- Panell de Seguiment de les 28 Tasques Curriculars (Estil Moodle / Aules) -->
            ${tasksPanelHtml}

            <!-- Navegador de Pestanyes per Blocs (Compacte i sense scroll) -->
            <div class="mb-6">
                <div class="flex items-center justify-between mb-2.5">
                    <h2 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                        <span>🗺️</span> Temari i Blocs Didàctics
                    </h2>
                    <span class="text-[11px] text-slate-400 hidden sm:inline">Tria un bloc per a veure els seus reptes</span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    ${BLOCS.map(b => {
                        const isActive = b.id === currentBlocTab;
                        const isCurrentActiveBlock = b.id === activeBlocId;
                        return `
                            <button data-bloc-tab-id="${b.id}" class="btn-bloc-tab relative flex items-center gap-2 p-2 sm:p-2.5 rounded-xl text-left transition-all border ${isActive ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-400 shadow-md shadow-blue-500/25 ring-2 ring-blue-500/40' : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800/80 hover:border-slate-700'}">
                                <span class="text-xl sm:text-2xl flex-shrink-0">${b.icon}</span>
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center gap-1">
                                        <span class="text-[10px] font-black uppercase tracking-wider ${isActive ? 'text-blue-100' : 'text-slate-400'}">Bloc ${b.numero}</span>
                                        ${isCurrentActiveBlock ? '<span class="text-[8px] px-1 rounded bg-amber-500/30 text-amber-300 border border-amber-500/40 font-black">ACTIU</span>' : ''}
                                    </div>
                                    <span class="text-xs font-bold block truncate ${isActive ? 'text-white' : 'text-slate-300'}">${b.titol}</span>
                                </div>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <!-- Contingut del Bloc seleccionat -->
            <div class="mb-12 bg-slate-950/60 border border-slate-850 p-6 rounded-3xl shadow-xl">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${activeBloc.color} flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                            ${activeBloc.icon}
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                                    Bloc ${activeBloc.numero}
                                </span>
                                ${activeBloc.id === activeBlocId ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-600/40">⭐ Tema Actual (Reptes Oberts)</span>' : ''}
                                ${!hasUnlockedInBloc ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">🔒 Bloc provisionalment tancat</span>' : ''}
                            </div>
                            <h3 class="text-xl sm:text-2xl font-black text-white">
                                ${activeBloc.titol}
                            </h3>
                        </div>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-400 max-w-md">
                        ${activeBloc.subtitol}
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    ${reptesHtml}
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments dels botons de pestanyes
    document.querySelectorAll('.btn-bloc-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            const blocId = btn.getAttribute('data-bloc-tab-id');
            if (blocId && blocId !== state.activeBlocTab) {
                sound.playClick();
                state.activeBlocTab = blocId;
                renderDashboard();
            }
        });
    });

    // Connectar esdeveniments dels botons de reptes
    document.querySelectorAll('.btn-start-repte').forEach(btn => {
        btn.addEventListener('click', () => {
            const repteId = btn.getAttribute('data-repte-id');
            sound.playClick();
            state.setView('repte', repteId);
        });
    });

    // Connectar esdeveniments de les caselles de tasques (Seguiment)
    const taskDetailTitle = document.getElementById('task-detail-title');
    document.querySelectorAll('.task-cell').forEach(cell => {
        const updateDetail = () => {
            if (!taskDetailTitle) return;
            const nom = cell.getAttribute('data-task-nom');
            const bloc = cell.getAttribute('data-task-bloc');
            const xp = cell.getAttribute('data-task-xp');
            const status = cell.getAttribute('data-task-status');
            let statusText = '';
            if (status === 'done') {
                statusText = '<span class="text-emerald-400 font-bold">✓ Superada (Tens la insígnia)</span>';
            } else if (status === 'failed') {
                statusText = '<span class="text-rose-400 font-bold">✗ No superada (Tasca ja passada a Aules)</span>';
            } else {
                statusText = '<span class="text-blue-300 font-bold">⏳ Pendent (Tasca futura)</span>';
            }
            taskDetailTitle.innerHTML = `<span class="text-white font-bold">${nom}</span> <span class="text-slate-400 font-normal">(${bloc} • +${xp} XP)</span> — ${statusText}`;
        };
        cell.addEventListener('mouseenter', updateDetail);
        cell.addEventListener('click', updateDetail);
    });

    document.getElementById('btn-hero-mecanografia')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('mecanografia');
    });

    document.getElementById('btn-hero-vitrina')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('vitrina');
    });
}


    // -------------------------------------------------------------
    // 7.3 VITRINA
    // -------------------------------------------------------------
// Vitrina d'Insígnies i Medalles de l'Alumnat

let currentFilter = 'totes'; // 'totes', 'desbloquejades', 'nivells', 'pro', 'activitats', 'especials', 'kahoots'
let showPenaltiesGuide = true; // Visible per defecte perquè tot l'alumnat conega el reglament de convivència

function renderVitrina() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;

    if (!student && !isTeacher) {
        main.innerHTML = `
            <div class="max-w-4xl mx-auto px-4 py-16 text-center animate-fade-in">
                <div class="w-20 h-20 mx-auto rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-4xl mb-4 shadow-xl">
                    🔒
                </div>
                <h2 class="text-2xl font-black text-white mb-2">Inicia sessió per a veure la teua Vitrina</h2>
                <p class="text-sm text-slate-400 mb-6 max-w-md mx-auto">
                    Identifica't amb el teu NIA per a consultar la teua col·lecció de medalles, reptes completats i el teu progrés de rang.
                </p>
                <button id="btn-vitrina-login" class="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-500/20 hover:scale-105 transition-all">
                    🚀 Entra amb el teu NIA
                </button>
            </div>
        `;
        document.getElementById('btn-vitrina-login')?.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('open-login-modal'));
        });
        return;
    }

    const studentId = student ? student.id : 'demo';
    const unlockedIds = state.getStudentBadges(studentId);
    const destacadaId = student ? student.insigniaDestacada : null;

    // 1. LLISTA EXCLUSIVA D'INSÍGNIES POSITIVES COL·LECCIONABLES (Èxits i Nivells)
    // El Trofeu Platí és la primera medalla absoluta de la col·lecció (a l'esquerra de tot)
    // Les insígnies negatives (PENALITZACIO) i les inactives/amagades pel docent NO sumen ni es mostren!
    const inactiveBadges = state.getInactiveBadges ? state.getInactiveBadges() : [];
    const platiBadge = INSIGNIES.find(b => b.id === 'TROFEU_PLATI');
    const allCollectible = [
        ...(platiBadge ? [{ ...platiBadge, esNivell: false }] : []),
        ...NIVELLS.map(n => ({
            id: n.codi,
            nom: n.nom,
            categoria: 'NIVELL',
            punts: 0,
            monedes: n.monedes || 0,
            minXP: n.minXP,
            imatge: n.imatge,
            descripcio: n.descripcio || `Assolit automàticament en arribar a ${n.minXP} punts XP acumulats.`,
            esNivell: true,
            nivellNum: n.nivell
        })),
        ...INSIGNIES.filter(ins => ins.categoria !== 'PENALITZACIO' && ins.id !== 'TROFEU_PLATI').map(ins => ({ ...ins, esNivell: false }))
    ];

    const collectibleBadges = allCollectible.filter(b => !inactiveBadges.includes(b.id));

    const totalBadgesCount = collectibleBadges.length;
    const unlockedCollectibleIds = collectibleBadges.filter(b => unlockedIds.includes(b.id)).map(b => b.id);
    const unlockedCount = unlockedCollectibleIds.length;
    const pctUnlocked = totalBadgesCount > 0 ? Math.round((unlockedCount / totalBadgesCount) * 100) : 0;

    // Recompte dinàmic per categoria d'insígnies actives
    const countNivells = collectibleBadges.filter(b => b.categoria === 'NIVELL').length;
    const countPro = collectibleBadges.filter(b => b.categoria === 'PRO' || b.categoria === 'SUPERAT').length;
    const countActivitats = collectibleBadges.filter(b => b.categoria === 'ACTIVITAT').length;
    const countEspecials = collectibleBadges.filter(b => b.categoria === 'ESPECIAL').length;
    const countMecanografia = collectibleBadges.filter(b => b.categoria === 'MECANOGRAFIA').length;
    const countKahoots = collectibleBadges.filter(b => b.categoria && b.categoria.startsWith('KAHOOT')).length;
    const countPlati = collectibleBadges.filter(b => b.categoria === 'PLATINUM').length;

    // 2. RENDERITZADOR DE TARGETA INDIVIDUAL D'INSÍGNIA
    function renderBadgeCard(b, customOptions = {}) {
        const opts = (typeof customOptions === 'object' && customOptions !== null) ? customOptions : {};
        const isLarge = !!opts.isLarge;
        const isUnlocked = unlockedIds.includes(b.id);
        const isDestacada = destacadaId === b.id;
        const isLevel = b.categoria === 'NIVELL';
        const isPlatinum = b.categoria === 'PLATINUM';

        // Estils visuals adaptats: Vores i aures netes
        let catStyle = CATEGORIES_INSIGNIA[b.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
        let cardBg = isUnlocked ? 'bg-slate-900/90' : 'bg-slate-950/40 opacity-50';
        let cardBorder = isUnlocked ? catStyle.colorVora : 'border-slate-800/80';
        let auraEffect = isUnlocked ? catStyle.glow : '';
        let badgePill = catStyle.badgePill;
        let badgeIcon = catStyle.icon;

        // Els nivells i el trofeu platí tenen aures i dissenys especials
        if (isLevel) {
            badgeIcon = '👑';
            badgePill = 'bg-indigo-950/90 text-indigo-200 border-indigo-400/60';
            if (isUnlocked) {
                cardBg = 'bg-gradient-to-b from-indigo-950/70 via-slate-900 to-slate-950';
                cardBorder = 'border-indigo-400/90';
                auraEffect = 'hover:shadow-[0_0_20px_rgba(99,102,241,0.6)]';
            }
        } else if (isPlatinum) {
            badgeIcon = '💎';
            badgePill = 'bg-cyan-950/90 text-cyan-200 border-cyan-400/80 animate-pulse';
            if (isUnlocked) {
                cardBg = 'bg-gradient-to-b from-cyan-950/80 via-slate-900 to-slate-950';
                cardBorder = 'border-cyan-300';
                auraEffect = 'hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]';
            }
        }

        // Monedes en joc per a reptes especials (ESP_04 i ESP_10)
        const studentClass = student ? student.classeId : (state.currentTeacher?.classes?.[0] || null);
        const relevantStudents = studentClass ? state.students.filter(s => s.classeId === studentClass) : state.students;

        let coinBountyBadgeHtml = '';
        let coinBountyPillHtml = '';
        if (b.id === 'ESP_04') {
            const hasWinner = relevantStudents.some(s => (s.insignies || []).includes('ESP_04'));
            if (!hasWinner) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="1 CiberCoin per al primer alumne de la classe que la demane!">🪙 1 en joc!</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha 1 CiberCoin en joc per a la teua classe!">
                        🪙 1 en joc
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="La CiberCoin ja ha sigut guanyada pel primer alumne de la classe">🪙 Reclamada</span>`;
            }
        } else if (b.id === 'ESP_05') {
            const hasWinner = relevantStudents.some(s => (s.insignies || []).includes('ESP_05'));
            if (!hasWinner) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="1 CiberCoin per al primer alumne de la classe que reporte una errada!">🪙 1 en joc!</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha 1 CiberCoin en joc per a qui reporte una errada!">
                        🪙 1 en joc
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="La CiberCoin ja ha sigut guanyada a la teua classe">🪙 Reclamada</span>`;
            }
        } else if (b.id === 'ESP_10') {
            const winnersCount = relevantStudents.filter(s => (s.insignies || []).includes('ESP_10')).length;
            const remaining = Math.max(0, 2 - winnersCount);
            if (remaining > 0) {
                coinBountyPillHtml = `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-300 border border-amber-500/50 flex items-center gap-0.5 animate-pulse" title="${remaining} CiberCoins en joc (Pregunta 1 i Pregunta 7)!">🪙 ${remaining === 2 ? '🪙 2 en joc!' : '1 en joc!'}</span>`;
                coinBountyBadgeHtml = `
                    <div class="absolute -top-2 -right-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-0.5 z-10 animate-bounce" title="Hi ha 2 CiberCoins en joc per classe (Pregunta 1 i Pregunta 7)!">
                        ${remaining === 2 ? '🪙🪙 2 en joc' : '🪙 1 en joc'}
                    </div>
                `;
            } else {
                coinBountyPillHtml = `<span class="text-[9px] font-bold text-slate-500 flex items-center gap-0.5" title="Les 2 CiberCoins ja han sigut reclamades a la classe">🪙 Reclamades</span>`;
            }
        }

        return `
            <div data-badge-click="${b.id}" class="card-insignia cursor-pointer relative ${isLarge ? 'p-3.5 sm:p-5' : 'p-3 sm:p-4'} rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:scale-[1.03] shadow-lg ${cardBg} ${cardBorder} ${auraEffect}">
                ${isDestacada ? `
                    <div class="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow-md flex items-center gap-1 z-10 animate-pulse">
                        <span>⭐</span> Destacada
                    </div>
                ` : coinBountyBadgeHtml}

                ${isLevel ? `
                    <div class="mb-2 flex items-center justify-between">
                        <span class="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-900/80 text-indigo-300 border border-indigo-500/40">
                            👑 RANG N${b.nivellNum}
                        </span>
                        <span class="text-[10px] font-extrabold text-indigo-300">
                            ${b.minXP} XP
                        </span>
                    </div>
                ` : ''}

                <div>
                    <!-- Emblema de la Insígnia -->
                    <div class="relative w-full aspect-square ${isLarge ? 'max-w-[125px] sm:max-w-[145px]' : 'max-w-[110px] sm:max-w-[125px]'} mx-auto mb-2 flex items-center justify-center">
                        <img 
                            src="${b.imatge}" 
                            alt="${b.nom}" 
                            class="w-full h-full object-contain ${(isLevel || isPlatinum || b.categoria === 'ESPECIAL' || b.categoria === 'MECANOGRAFIA' || (b.categoria && b.categoria.startsWith('KAHOOT')) || b.categoria === 'PENALITZACIO' || (b.imatge && b.imatge.endsWith('.svg'))) ? 'rounded-2xl border border-slate-700/40' : ''} transition-transform duration-300 hover:scale-105 ${!isUnlocked ? 'grayscale contrast-75' : ''}"
                            style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 10px rgba(99,102,241,0.7));' : 'filter: drop-shadow(0 0 8px rgba(0,0,0,0.5));') : ''}"
                            loading="lazy"
                        />
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 rounded-2xl flex items-center justify-center bg-slate-950/50 backdrop-blur-[1px]">
                                <span class="${isLarge ? 'text-3xl' : 'text-2xl'} filter drop-shadow">🔒</span>
                            </div>
                        ` : ''}
                    </div>

                    <!-- Categoria i XP -->
                    <div class="flex items-center justify-between gap-1 mb-1">
                        <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${badgePill} border truncate">
                            ${badgeIcon} ${isLevel ? 'RANG' : b.categoria}
                        </span>
                        ${isLevel ? `
                            <span class="text-[10px] font-black text-indigo-300 whitespace-nowrap flex items-center gap-1">
                                <span>${b.minXP != null ? `${b.minXP} XP` : '0 XP'}</span>
                                ${b.monedes ? `<span class="text-yellow-300 font-black bg-amber-500/20 px-1 py-0.5 rounded border border-amber-500/30">🪙+${b.monedes}</span>` : ''}
                            </span>
                        ` : (b.punts !== 0 || b.monedes || coinBountyPillHtml ? `
                            <span class="text-[10px] font-black ${b.punts > 0 ? 'text-amber-400' : (b.punts < 0 ? 'text-rose-400' : 'text-yellow-400')} whitespace-nowrap flex items-center gap-1">
                                ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '')}
                                ${b.monedes ? `<span class="text-yellow-300">🪙+${b.monedes}</span>` : ''}
                                ${coinBountyPillHtml}
                            </span>
                        ` : '')}
                    </div>

                    <!-- Títol -->
                    <h4 class="text-xs sm:text-[13px] font-black text-white leading-tight mb-1.5 text-center break-words min-h-[2.2rem] flex items-center justify-center" title="${b.nom}">
                        ${b.nom}
                    </h4>
                </div>

                <!-- Estat / Botó Destacar -->
                <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1 mt-auto">
                    ${isUnlocked ? `
                        <span class="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                            ✓ Assolida
                        </span>
                        ${student ? `
                            <button data-badge-id="${b.id}" class="btn-destacar-insignia text-[10px] px-2.5 py-1 rounded-lg transition-all font-black ${isDestacada ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white'}" title="${isDestacada ? 'Ja és la teua insígnia destacada al perfil i rànquing' : 'Fes clic per a destacar esta insígnia al teu perfil i al rànquing'}">
                                ${isDestacada ? 'Destacada ⭐' : 'Destacar'}
                            </button>
                        ` : ''}
                    ` : `
                        <span class="text-[10px] font-bold text-slate-500 flex items-center gap-0.5">
                            🔒 Bloquejada
                        </span>
                        <span class="text-[9px] text-slate-600 font-semibold">Detalls</span>
                    `}
                </div>
            </div>
        `;
    }

    // 3. ORGANITZACIÓ PER SECCIONS DE LA VITRINA
    // Secció Platí
    const platiList = collectibleBadges.filter(b => b.categoria === 'PLATINUM');

    // Secció Nivells (N1 a N12)
    const nivellsList = collectibleBadges.filter(b => b.categoria === 'NIVELL');

    // Secció Blocs (Superats i PRO)
    const blocOkIds = ['B1_OK', 'B2_OK', 'B3_OK', 'B4_OK', 'B5_OK'];
    const blocProIds = ['B1_PRO', 'B2_PRO', 'B3_PRO', 'B4_PRO', 'B5_PRO'];
    const blocOkBadges = blocOkIds.map(id => collectibleBadges.find(b => b.id === id)).filter(Boolean);
    const blocProBadges = blocProIds.map(id => collectibleBadges.find(b => b.id === id)).filter(Boolean);
    const blocsList = [...blocOkBadges, ...blocProBadges];
    // Per si s'afegiren altres insígnies de bloc en el futur
    collectibleBadges.forEach(b => {
        if ((b.categoria === 'PRO' || b.categoria === 'SUPERAT') && !blocsList.some(x => x.id === b.id)) {
            blocsList.push(b);
        }
    });

    // Secció Curriculars (activitats i reptes)
    const curricularsList = collectibleBadges.filter(b => b.categoria === 'ACTIVITAT');

    // Secció Especials
    const especialsList = collectibleBadges.filter(b => b.categoria === 'ESPECIAL');

    // Secció Mecanografia
    const mecanografiaList = collectibleBadges.filter(b => b.categoria === 'MECANOGRAFIA');

    // Secció Kahoot
    const kahootsList = collectibleBadges.filter(b => b.categoria && b.categoria.startsWith('KAHOOT'));

    // Filtre d'ajuda
    const filterGroup = (list) => {
        if (currentFilter === 'desbloquejades') {
            return list.filter(b => unlockedIds.includes(b.id));
        }
        return list;
    };

    const shouldShow = (categoryKey) => {
        if (currentFilter === 'totes' || currentFilter === 'desbloquejades') return true;
        return currentFilter === categoryKey;
    };

    // GENERACIÓ DE SECCIONS INDEPENDENTS
    // Secció 1: Platí
    let platiSectionHtml = '';
    const displayPlati = filterGroup(platiList);
    if (shouldShow('plati') && displayPlati.length > 0) {
        const countUnlocked = displayPlati.filter(b => unlockedIds.includes(b.id)).length;
        platiSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-cyan-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">💎</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-cyan-200">Trofeu Màxim: Platí (100% del Curs)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Màxim guardó d'excel·lència per assolir el 100% de les insígnies actives del curs.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300">
                        ${countUnlocked} / ${displayPlati.length}
                    </span>
                </div>
                <div class="flex justify-center">
                    <div class="w-full max-w-xs sm:max-w-sm">
                        ${displayPlati.map(renderBadgeCard).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    // Secció 2: Nivells (2 files de 6)
    let nivellsSectionHtml = '';
    const displayNivells = filterGroup(nivellsList);
    if (shouldShow('nivells') && displayNivells.length > 0) {
        const countUnlocked = displayNivells.filter(b => unlockedIds.includes(b.id)).length;
        nivellsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-indigo-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">👑</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-indigo-200">Nivells de Rang (1 a 12)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Escala de rang i progressió d'experiència (XP) al llarg del curs. Els 3 últims nivells (N10 a N12) atorguen 1 CiberCoin!</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-indigo-950 border border-indigo-500/50 text-indigo-300">
                        ${countUnlocked} / ${displayNivells.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                    ${displayNivells.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 3: Blocs (10 de blocs en 2 files de 5)
    let blocsSectionHtml = '';
    const displayBlocs = filterGroup(blocsList);
    if (shouldShow('pro') && displayBlocs.length > 0) {
        const countUnlocked = displayBlocs.filter(b => unlockedIds.includes(b.id)).length;
        blocsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-amber-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🥇</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-amber-200">Insígnies de Superació de Blocs (10)</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Reconeixement de superació de continguts (nota ≥ 5) i excel·lència PRO (nota ≥ 9, 1 CiberCoin).</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-amber-950 border border-amber-500/50 text-amber-300">
                        ${countUnlocked} / ${displayBlocs.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 sm:gap-4">
                    ${displayBlocs.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 4: Curriculars (28 activitats en fila nova)
    let curricularsSectionHtml = '';
    const displayCurriculars = filterGroup(curricularsList);
    if (shouldShow('activitats') && displayCurriculars.length > 0) {
        const countUnlocked = displayCurriculars.filter(b => unlockedIds.includes(b.id)).length;
        curricularsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-blue-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🔵</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-blue-200">Reptes i Activitats Curriculars (${displayCurriculars.length})</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Tasques, activitats d'Aules i reptes pràctics dels Blocs 1 a 5.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-blue-950 border border-blue-500/50 text-blue-300">
                        ${countUnlocked} / ${displayCurriculars.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
                    ${displayCurriculars.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 5: Especials (Tamany i columnes adaptatius segons el nombre d'actives)
    let especialsSectionHtml = '';
    const displayEspecials = filterGroup(especialsList);
    if (shouldShow('especials') && displayEspecials.length > 0) {
        const countUnlocked = displayEspecials.filter(b => unlockedIds.includes(b.id)).length;
        const totalActiveEspecials = especialsList.length;

        // Configuració dinàmica: si hi ha <= 10 actives (com ara que n'hi ha 10), 5 per fila en 2 files i targetes més amples; si en són 11 o 12+, 6 per fila.
        let especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';
        let isSpecialLarge = false;

        if (totalActiveEspecials <= 5) {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 max-w-5xl mx-auto';
            isSpecialLarge = true;
        } else if (totalActiveEspecials <= 10) {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5';
            isSpecialLarge = true;
        } else {
            especialsGridClass = 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6';
            isSpecialLarge = false;
        }

        especialsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-purple-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🟣</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-purple-200">Insígnies Especials de Mèrit (${displayEspecials.length})</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Reconeixements per actitud, treball cooperatiu, mentoria, perseverança i iniciativa TIC.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-purple-950 border border-purple-500/50 text-purple-300">
                        ${countUnlocked} / ${displayEspecials.length}
                    </span>
                </div>
                <div class="grid ${especialsGridClass} gap-3 sm:gap-4">
                    ${displayEspecials.map(b => renderBadgeCard(b, { isLarge: isSpecialLarge })).join('')}
                </div>
            </section>
        `;
    }

    // Secció 6: Gimnàs de Mecanografia (5 en una fila neta)
    let mecanografiaSectionHtml = '';
    const displayMecanografia = filterGroup(mecanografiaList);
    if (shouldShow('mecanografia') && displayMecanografia.length > 0) {
        const countUnlocked = displayMecanografia.filter(b => unlockedIds.includes(b.id)).length;
        mecanografiaSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-orange-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">⌨️</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-orange-200">Gimnàs de Mecanografia</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Medalles automàtiques per superar els blocs del curs de mecanografia, assolir 100% de precisió o batre els 40 PPM.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-orange-950 border border-orange-500/50 text-orange-300">
                        ${countUnlocked} / ${displayMecanografia.length}
                    </span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                    ${displayMecanografia.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    // Secció 7: Kahoot (3 en fila nova)
    let kahootsSectionHtml = '';
    const displayKahoots = filterGroup(kahootsList);
    if (shouldShow('kahoots') && displayKahoots.length > 0) {
        const countUnlocked = displayKahoots.filter(b => unlockedIds.includes(b.id)).length;
        kahootsSectionHtml = `
            <section class="mb-10">
                <div class="flex items-center justify-between border-b border-yellow-500/30 pb-3 mb-4">
                    <div class="flex items-center gap-2.5">
                        <span class="text-xl">🏆</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-yellow-200">Podi Kahoot</h3>
                            <p class="text-[11px] sm:text-xs text-slate-400">Medalles oficials de podi (Or, Plata i Bronze) obtingudes a les partides i tornejos de Kahoot a l'aula.</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-2.5 py-1 rounded-full bg-yellow-950 border border-yellow-500/50 text-yellow-300">
                        ${countUnlocked} / ${displayKahoots.length}
                    </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
                    ${displayKahoots.map(renderBadgeCard).join('')}
                </div>
            </section>
        `;
    }

    const allSectionsCombinedHtml = [
        platiSectionHtml,
        nivellsSectionHtml,
        blocsSectionHtml,
        curricularsSectionHtml,
        especialsSectionHtml,
        mecanografiaSectionHtml,
        kahootsSectionHtml
    ].filter(Boolean).join('');

    const vitrinaSectionsHtml = allSectionsCombinedHtml || `
        <div class="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 text-center my-6">
            <span class="text-4xl mb-3 block">🏅</span>
            <h3 class="text-base font-bold text-white mb-1">Encara no tens cap insígnia d'esta categoria</h3>
            <p class="text-xs text-slate-400">Completa activitats a Aules, supera el Tour Virtual o puja de nivell per a omplir la teua vitrina!</p>
        </div>
    `;

    // 3. TRACTAMENT SEPARAT DE LES INSÍGNIES NEGATIVES / INCIDÈNCIES (DIRECTES I PROGRESSIVES 1/5..5/5)
    const negativeBadgesList = INSIGNIES.filter(i => i.categoria === 'PENALITZACIO');
    const directNegList = negativeBadgesList.filter(i => i.tipusPenalitzacio !== 'progressiva');
    const progressiveNegList = negativeBadgesList.filter(i => i.tipusPenalitzacio === 'progressiva');
    const forcedPenaltyLock = student ? state.getActiveForcedPenaltyBadge(student) : null;

    const studentPenalties = negativeBadgesList.filter(b => unlockedIds.includes(b.id));
    const warningsInProgress = student ? progressiveNegList.map(b => ({
        badge: b,
        count: state.getPenaltyWarningsCount(student, b.id),
        max: b.maxAvisos || 5
    })).filter(w => w.count > 0 && w.count < w.max) : [];

    // Càlcul exacte d'XP restats (directes + tots els avisos acumulats en progressives)
    const totalPuntsRestatsDirectes = directNegList
        .filter(b => unlockedIds.includes(b.id))
        .reduce((sum, b) => sum + Math.abs(b.punts || 0), 0);
    const totalPuntsRestatsProgressives = student ? progressiveNegList.reduce((sum, b) => {
        const c = state.getPenaltyWarningsCount(student, b.id);
        return sum + (c * Math.abs(b.puntsPerAvis || 10));
    }, 0) : 0;
    const totalPuntsRestats = totalPuntsRestatsDirectes + totalPuntsRestatsProgressives;

    const hasAnyConductIssue = studentPenalties.length > 0 || warningsInProgress.length > 0;

    let conductSectionHtml = '';
    if (!hasAnyConductIssue) {
        conductSectionHtml = `
            <div class="p-6 rounded-3xl bg-slate-900/60 border border-emerald-500/30 backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div class="flex items-center gap-4">
                    <div class="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-3xl shadow-lg shadow-emerald-950/50 flex-shrink-0">
                        🛡️
                    </div>
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-[10px] font-black uppercase mb-1">
                            ✓ Conducta Impecable
                        </div>
                        <h3 class="text-base font-black text-white">Expedient d'Aula Net (0 Incidències)</h3>
                        <p class="text-xs text-slate-400 max-w-xl">
                            ${student ? `<strong class="text-slate-300">${student.alies || student.nomReal}</strong>` : 'L\'alumne/a'} no té cap avís ni penalització registrada a les sessions d'aula d'informàtica. Continua així!
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-3 w-full md:w-auto justify-end">
                    <span class="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-black">
                        0 XP restats
                    </span>
                    <button id="btn-toggle-penalties-guide" class="text-xs text-slate-400 hover:text-slate-200 underline font-medium cursor-pointer">
                        ${showPenaltiesGuide ? 'Amagar Reglament' : 'Veure Reglament ℹ️'}
                    </button>
                </div>
            </div>
        `;
    } else {
        conductSectionHtml = `
            <div class="p-6 rounded-3xl bg-rose-950/30 border border-rose-500/40 backdrop-blur-sm shadow-xl space-y-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-rose-900/50">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-rose-900/60 border border-rose-500/50 flex items-center justify-center text-2xl flex-shrink-0">
                            ⚠️
                        </div>
                        <div>
                            <h3 class="text-base font-black text-rose-200">
                                Incidències i Avisos Registrats (${studentPenalties.length} ${studentPenalties.length === 1 ? 'insígnia' : 'insígnies'}${warningsInProgress.length > 0 ? ` • ${warningsInProgress.length} en curs` : ''})
                            </h3>
                            <p class="text-xs text-rose-300/80">
                                Les incidències resten XP i, en completar-se, bloquegen la teua insígnia destacada temporalment (o tot el curs en el cas d'El Troll).
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="px-3.5 py-1.5 rounded-xl bg-rose-900/80 border border-rose-500/50 text-rose-200 text-xs font-black">
                            -${totalPuntsRestats} XP totals
                        </span>
                        <button id="btn-toggle-penalties-guide" class="text-xs text-rose-300 hover:text-white underline font-medium cursor-pointer">
                            ${showPenaltiesGuide ? 'Amagar' : 'Reglament ℹ️'}
                        </button>
                    </div>
                </div>

                ${forcedPenaltyLock ? `
                    <div class="p-3.5 rounded-2xl bg-rose-950/80 border-2 border-rose-500/80 flex items-center gap-3 text-xs">
                        <span class="text-2xl flex-shrink-0">🔒</span>
                        <div>
                            <strong class="text-rose-200 block">Insígnia destacada bloquejada: ${forcedPenaltyLock.badge.nom}</strong>
                            <span class="text-rose-300/90">${forcedPenaltyLock.textDurada}. No podràs canviar la medalla destacada al Rànquing fins que expire la sanció o la retire el professor.</span>
                        </div>
                    </div>
                ` : ''}

                ${studentPenalties.length > 0 ? `
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-rose-300 block mb-2">🔴 Insígnies de Penalització Actives:</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            ${studentPenalties.map(p => `
                                <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-rose-500/50 flex items-center gap-3 shadow-md">
                                    <img src="${p.imatge}" alt="${p.nom}" class="w-12 h-12 object-contain rounded-xl border border-rose-500/30 bg-rose-950/40" />
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center justify-between gap-1">
                                            <h5 class="text-xs font-black text-rose-300 truncate">${p.nom}</h5>
                                            <span class="text-[10px] font-black text-rose-400 bg-rose-950 px-2 py-0.5 rounded-full border border-rose-800">${p.punts} XP</span>
                                        </div>
                                        <p class="text-[10px] text-slate-400 line-clamp-2 mt-0.5">${p.descripcio}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${warningsInProgress.length > 0 ? `
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 block mb-2">🟡 Avisos Progressius Acumulats (en arribar a 5/5 s'atorga la insígnia i es bloqueja 14 dies):</span>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            ${warningsInProgress.map(w => {
                                const segs = Array.from({ length: w.max }, (_, idx) => `<span class="h-1.5 flex-1 rounded-full ${idx < w.count ? 'bg-amber-400' : 'bg-slate-800'}"></span>`).join('');
                                return `
                                    <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-600/50 shadow-md">
                                        <div class="flex items-center gap-3">
                                            <img src="${w.badge.imatge}" alt="${w.badge.nom}" class="w-10 h-10 object-contain rounded-xl border border-amber-500/40 bg-slate-950 opacity-85" />
                                            <div class="flex-1 min-w-0">
                                                <div class="flex items-center justify-between gap-1">
                                                    <h5 class="text-xs font-black text-amber-200 truncate">${w.badge.nom}</h5>
                                                    <span class="text-[10px] font-black text-amber-300 bg-amber-950 px-2 py-0.5 rounded-full border border-amber-700">${w.count}/${w.max} (${w.count * (w.badge.puntsPerAvis || -10)} XP)</span>
                                                </div>
                                                <div class="flex items-center gap-1 mt-2">${segs}</div>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    const penaltiesGuideHtml = showPenaltiesGuide ? `
        <div class="mt-4 p-5 sm:p-6 rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl animate-fade-in space-y-5">
            <div>
                <h4 class="text-xs sm:text-sm font-black text-white uppercase tracking-wider mb-1.5 flex items-center gap-2">
                    <span>📋</span> Reglament Oficial de Convivència i Insígnies d'Atenció (IES Benigasló)
                </h4>
                <p class="text-xs text-slate-400 leading-relaxed">
                    A classe d'informàtica existeixen dos tipus d'incidències: <strong class="text-amber-300">Progressives</strong> (et donen marge de rectificació fins a 5 avisos, però cada avís resta XP) i <strong class="text-rose-300">Directes</strong> (s'apliquen immediatament). Quan reps una insígnia negativa completa, queda <strong class="text-white">bloquejada com a insígnia destacada</strong> al Rànquing i no te la podràs llevar fins que passe el temps de sanció!
                </p>
            </div>

            <!-- Progressives -->
            <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                    <span>🟡</span> Progressives per Avisos (5/5 → Insígnia + Bloqueig 14 dies al Rànquing)
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    ${progressiveNegList.map(neg => `
                        <div class="p-3.5 rounded-2xl bg-slate-950/85 border border-amber-900/40 flex flex-col justify-between">
                            <div class="flex items-center gap-2.5 mb-2">
                                <img src="${neg.imatge}" alt="${neg.nom}" class="w-11 h-11 object-contain rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0" />
                                <div>
                                    <span class="text-xs font-black text-white block leading-tight">${neg.nom}</span>
                                    <span class="text-[10px] font-black text-amber-300 block">${neg.puntsPerAvis} XP/avís (5 = ${neg.punts} XP)</span>
                                    <span class="text-[9px] text-rose-400 font-bold">🔒 14 dies al 5/5</span>
                                </div>
                            </div>
                            <p class="text-[10px] text-slate-400 leading-snug">${neg.descripcio}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Directes -->
            <div>
                <div class="text-[11px] font-black uppercase tracking-wider text-rose-300 mb-2 flex items-center gap-1.5">
                    <span>🔴</span> Directes (Aplicació immediata · 7 dies de bloqueig · El Troll: TOT EL CURS)
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    ${directNegList.map(neg => `
                        <div class="p-3.5 rounded-2xl bg-slate-950/85 border ${neg.bloqueigPermanent ? 'border-rose-500/70 shadow-md shadow-rose-950/50' : 'border-rose-900/40'} flex flex-col justify-between">
                            <div class="flex items-center gap-2.5 mb-2">
                                <img src="${neg.imatge}" alt="${neg.nom}" class="w-11 h-11 object-contain rounded-xl bg-slate-900 border border-slate-800 flex-shrink-0" />
                                <div>
                                    <span class="text-xs font-black text-white block leading-tight">${neg.nom}</span>
                                    <span class="text-[10px] font-black text-rose-400 block">${neg.punts} XP directa</span>
                                    <span class="text-[9px] font-black ${neg.bloqueigPermanent ? 'text-rose-300 bg-rose-950 px-1.5 py-0.2 rounded border border-rose-600' : 'text-rose-400'}">
                                        ${neg.bloqueigPermanent ? '🔒 TOT EL CURS' : `🔒 ${neg.bloqueigDies || 7} dies`}
                                    </span>
                                </div>
                            </div>
                            <p class="text-[10px] text-slate-400 leading-snug">${neg.descripcio}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    ` : '';

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Barra superior amb botó arrere -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-vitrina-top-back" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
            </div>

            <!-- Capçalera Hero de la Vitrina -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 border border-slate-800 p-6 sm:p-8 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/40 text-indigo-300 text-xs font-bold mb-3">
                            <span>🏅</span> Vitrina d'Insígnies i Medalles
                        </div>
                        <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            ${student ? `La Col·lecció de <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">${student.alies}</span> 🏆` : 'Catàleg Oficial d\'Insígnies 🏆'}
                        </h1>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                            Completa reptes a l'aula, aconsegueix bones qualificacions i destaca en mecanografia per a col·leccionar totes les medalles del curs!
                        </p>
                    </div>

                    <!-- Estadístiques de col·lecció (Només mèrits positius) -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-inner w-full md:w-auto min-w-[260px]">
                        <div class="relative flex-shrink-0">
                            <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-2xl shadow-lg">
                                🎖️
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-black uppercase tracking-wider text-slate-400">Col·lecció d'Èxits</span>
                                <span class="text-xs font-black text-amber-400">${unlockedCount} / ${totalBadgesCount}</span>
                            </div>
                            <span class="text-sm font-black text-white">${pctUnlocked}% Completat</span>
                            <div class="w-full bg-slate-950 rounded-full h-2 mt-1.5 border border-slate-800 overflow-hidden">
                                <div class="bg-gradient-to-r from-amber-500 to-emerald-400 h-2 rounded-full transition-all duration-500" style="width: ${pctUnlocked}%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Botó per a tornar al Tauler -->
                <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button id="btn-vitrina-tornar" class="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition">
                        <span>⬅️</span> Tornar al Mapa de la Missió
                    </button>
                    ${student && student.insigniaDestacada ? `
                        <div class="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                            <span>⭐</span> Destacada al teu perfil: <strong>${[...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom }))].find(i => i.id === student.insigniaDestacada)?.nom || 'Insígnia'}</strong>
                        </div>
                    ` : ''}
                </div>
            </div>

            <!-- Filtres per categoria (Exclusius de mèrits) -->
            <div class="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin">
                <button data-filter="totes" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'totes' ? 'bg-blue-600 text-white border-blue-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    Totes (${totalBadgesCount})
                </button>
                <button data-filter="desbloquejades" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'desbloquejades' ? 'bg-emerald-600 text-white border-emerald-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    ✓ Meues (${unlockedCount})
                </button>
                <button data-filter="plati" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'plati' ? 'bg-cyan-600 text-white border-cyan-300 shadow-md' : 'bg-slate-900/80 text-cyan-300 border-cyan-800/60 hover:text-cyan-100'}">
                    💎 Trofeu Platí (${countPlati})
                </button>
                <button data-filter="nivells" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'nivells' ? 'bg-indigo-600 text-white border-indigo-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    👑 Nivells de Rang (${countNivells})
                </button>
                <button data-filter="pro" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'pro' ? 'bg-amber-600 text-white border-amber-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🥇 PRO i Blocs (${countPro})
                </button>
                <button data-filter="activitats" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'activitats' ? 'bg-cyan-600 text-white border-cyan-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🔵 Reptes Curriculars (${countActivitats})
                </button>
                <button data-filter="especials" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'especials' ? 'bg-purple-600 text-white border-purple-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🟣 Especials de Mèrit (${countEspecials})
                </button>
                <button data-filter="mecanografia" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'mecanografia' ? 'bg-orange-600 text-white border-orange-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    ⌨️ Mecanografia (${countMecanografia})
                </button>
                <button data-filter="kahoots" class="btn-filter px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${currentFilter === 'kahoots' ? 'bg-yellow-600 text-white border-yellow-400 shadow-md' : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'}">
                    🏆 Podi Kahoot (${countKahoots})
                </button>
            </div>

            <!-- Seccions Organitzades de la Vitrina -->
            <div class="space-y-4">
                ${vitrinaSectionsHtml}
            </div>

            <!-- SECCIÓ INDEPENDENT: CONVIVÈNCIA I INCIDÈNCIES -->
            <div class="mt-12 pt-8 border-t border-slate-800">
                <div class="mb-4">
                    <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Convivència i Responsabilitat Digital</span>
                    <h2 class="text-xl font-black text-white">Registre de Conducta a l'Aula Informàtica</h2>
                </div>
                ${conductSectionHtml}
                ${penaltiesGuideHtml}
            </div>
        </div>
    `;

    document.getElementById('btn-vitrina-top-back')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-vitrina-tornar')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-toggle-penalties-guide')?.addEventListener('click', () => {
        sound.playClick();
        showPenaltiesGuide = !showPenaltiesGuide;
        renderVitrina();
    });

    document.querySelectorAll('.btn-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            const f = btn.getAttribute('data-filter');
            if (f) {
                sound.playClick();
                currentFilter = f;
                renderVitrina();
            }
        });
    });

    document.querySelectorAll('.btn-destacar-insignia').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const bId = btn.getAttribute('data-badge-id');
            if (bId && student) {
                const locked = state.getActiveForcedPenaltyBadge(student);
                if (locked) {
                    sound.playError();
                    alert(`🔒 Tens la insígnia destacada bloquejada per la sanció «${locked.badge.nom}» (${locked.textDurada}). No la pots canviar fins que finalitze la sanció.`);
                    return;
                }
                sound.playClick();
                state.setInsigniaDestacada(bId);
                renderVitrina();
            }
        });
    });

    document.querySelectorAll('.card-insignia').forEach(card => {
        card.addEventListener('click', () => {
            const bId = card.getAttribute('data-badge-click');
            const b = collectibleBadges.find(item => item.id === bId);
            if (b) {
                sound.playClick();
                showBadgeDetailModal(b, unlockedIds.includes(b.id), destacadaId === b.id);
            }
        });
    });
}

function showBadgeDetailModal(badge, isUnlocked, isDestacada) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const isLevel = badge.categoria === 'NIVELL';
    let catStyle = CATEGORIES_INSIGNIA[badge.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
    let badgePill = catStyle.badgePill;
    let badgeIcon = catStyle.icon;

    if (isLevel) {
        badgeIcon = '👑';
        badgePill = 'bg-indigo-950/90 text-indigo-200 border-indigo-400/60';
    }

    const activeStudentClass = state.currentStudent ? state.currentStudent.classeId : (state.currentTeacher?.classes?.[0] || null);
    const relevantStudentsModal = activeStudentClass ? state.students.filter(s => s.classeId === activeStudentClass) : state.students;

    let specialBountyModalHtml = '';
    if (badge.id === 'ESP_04') {
        const hasWinner = relevantStudentsModal.some(s => (s.insignies || []).includes('ESP_04'));
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${hasWinner ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 1 CiberCoin per al primer alumne</strong>
                    <p class="text-[11px] leading-tight">
                        ${hasWinner 
                            ? '⚠️ La CiberCoin d\'este repte ja ha sigut atorgada al primer alumne de la teua classe. Rebràs els 50 XP en demanar la insígnia!' 
                            : '✨ <strong>CiberCoin encara en joc!</strong> El primer alumne de la classe que demane la insígnia s\'emportarà 1 CiberCoin extra!'}
                    </p>
                </div>
            </div>
        `;
    } else if (badge.id === 'ESP_05') {
        const hasWinner = relevantStudentsModal.some(s => (s.insignies || []).includes('ESP_05'));
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${hasWinner ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 1 CiberCoin per al primer alumne</strong>
                    <p class="text-[11px] leading-tight">
                        ${hasWinner 
                            ? '⚠️ La CiberCoin d\'este repte ja ha sigut atorgada al primer alumne de la teua classe que va detectar una errada. Rebràs els 50 XP en aconseguir la insígnia!' 
                            : '✨ <strong>CiberCoin encara en joc!</strong> El primer alumne de la classe que detecte i reporte una errada als materials guanyarà 1 CiberCoin extra!'}
                    </p>
                </div>
            </div>
        `;
    } else if (badge.id === 'ESP_10') {
        const winnersCount = relevantStudentsModal.filter(s => (s.insignies || []).includes('ESP_10')).length;
        const remaining = Math.max(0, 2 - winnersCount);
        specialBountyModalHtml = `
            <div class="p-3 rounded-2xl ${remaining === 0 ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-amber-950/50 border-amber-500/60 text-amber-300'} border text-xs mb-4 flex items-center gap-2.5 text-left">
                <span class="text-2xl shrink-0">🪙🪙</span>
                <div>
                    <strong class="text-white block font-black mb-0.5">Premi Especial: 2 CiberCoins en joc (P1 i P7)</strong>
                    <p class="text-[11px] leading-tight">
                        ${remaining > 0 
                            ? `✨ <strong>Hi ha ${remaining} CiberCoin${remaining > 1 ? 's' : ''} en joc!</strong> (1 per a qui trobe la resposta a la P1 i 1 per a qui trobe la P7 sense ajuda).` 
                            : '⚠️ Les 2 CiberCoins ja han sigut reclamades a la teua classe. Igualment rebràs els 50 XP en superar-ho!'}
                    </p>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border ${isLevel ? 'border-indigo-400/80' : catStyle.colorVora} rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-100">
                <button id="modal-close-badge" class="absolute top-5 right-5 text-slate-400 hover:text-white text-xl">✕</button>

                <div class="text-center">
                    <div class="relative w-36 h-36 mx-auto mb-4 flex items-center justify-center">
                        <img src="${badge.imatge}" alt="${badge.nom}" class="w-full h-full object-contain ${(isLevel || badge.categoria === 'MECANOGRAFIA' || (badge.categoria && badge.categoria.startsWith('KAHOOT')) || badge.categoria === 'PENALITZACIO') ? 'rounded-2xl border border-slate-700/50' : ''} ${!isUnlocked ? 'grayscale contrast-75' : ''}" style="${isUnlocked ? (isLevel ? 'filter: drop-shadow(0 0 16px rgba(99,102,241,0.8));' : 'filter: drop-shadow(0 0 12px rgba(0,0,0,0.6));') : ''}" />
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 bg-slate-950/60 rounded-2xl flex items-center justify-center backdrop-blur-[1px]">
                                <span class="text-4xl filter drop-shadow">🔒</span>
                            </div>
                        ` : ''}
                    </div>

                    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${badgePill} border text-[10px] font-black uppercase mb-2">
                        <span>${badgeIcon}</span> ${isLevel ? `RANG DE NIVELL (N${badge.nivellNum})` : badge.categoria}
                    </div>

                    <h3 class="text-xl font-black text-white mb-1">${badge.nom}</h3>
                    
                    <div class="flex items-center justify-center gap-3 text-xs font-bold mb-4">
                        ${isLevel ? `
                            <span class="text-indigo-300 font-black flex items-center gap-1.5">
                                <span>👑 Requereix ${badge.minXP != null ? badge.minXP : 0} XP Acumulats</span>
                                ${badge.monedes ? `<span class="text-yellow-300 font-extrabold bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">🪙 +${badge.monedes} CiberCoin</span>` : ''}
                            </span>
                        ` : (badge.punts !== 0 || badge.monedes ? `
                            <span class="${badge.punts > 0 ? 'text-amber-400' : (badge.punts < 0 ? 'text-rose-400' : 'text-yellow-400')} flex items-center gap-1.5">
                                ${badge.punts > 0 ? `+${badge.punts} XP Recompensa` : (badge.punts < 0 ? `${badge.punts} XP` : '')}
                                ${badge.monedes ? `<span class="text-yellow-300 font-black">🪙 +${badge.monedes} CiberCoin</span>` : ''}
                            </span>
                        ` : '<span class="text-slate-400">Reconeixement de Fita (0 XP)</span>')}
                        <span class="text-slate-600">•</span>
                        <span class="${isUnlocked ? 'text-emerald-400' : 'text-slate-500'}">
                            ${isUnlocked ? '✓ Aconseguida' : '🔒 Pendent d\'aconseguir'}
                        </span>
                    </div>

                    ${specialBountyModalHtml}

                    <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-left mb-6">
                        <h5 class="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Descripció i Criteris:</h5>
                        <p class="text-xs text-slate-300 leading-relaxed">${badge.descripcio || 'Sense descripció disponible.'}</p>
                    </div>

                    <div class="flex items-center gap-3">
                        ${isUnlocked && state.currentStudent ? `
                            <button id="btn-modal-destacar" class="flex-1 py-2.5 px-4 rounded-xl font-black text-xs transition ${isDestacada ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.02] shadow-md'}">
                                ${isDestacada ? '⭐ Destacada al Perfil i Rànquing' : '⭐ Destacar al Perfil i Rànquing'}
                            </button>
                        ` : ''}
                        <button id="btn-modal-tancar" class="flex-1 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition">
                            Tancar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const closeBadgeModal = () => { container.innerHTML = ''; };
    document.getElementById('modal-close-badge')?.addEventListener('click', closeBadgeModal);
    document.getElementById('btn-modal-tancar')?.addEventListener('click', closeBadgeModal);
    document.getElementById('btn-modal-destacar')?.addEventListener('click', () => {
        state.setInsigniaDestacada(badge.id);
        closeBadgeModal();
        renderVitrina();
    });
}

    // -------------------------------------------------------------
    // 7.3.5 TENDA DE RECOMPENSES
    // -------------------------------------------------------------
// Component de la Tenda de Recompenses i Privilegis d'Aula (CiberCoins)

function renderTenda() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode;

    if (!student && !isTeacher) {
        main.innerHTML = `
            <div class="max-w-4xl mx-auto px-4 py-16 text-center animate-fade-in">
                <div class="w-20 h-20 mx-auto rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-4xl mb-4 shadow-xl">
                    🔒
                </div>
                <h2 class="text-2xl font-black text-white mb-2">Inicia sessió per a veure la Tenda de Recompenses</h2>
                <p class="text-sm text-slate-400 mb-6 max-w-md mx-auto">
                    Identifica't amb el teu NIA per a consultar el teu saldo de Monedes Digitals (CiberCoins) i descobrir els privilegis d'aula.
                </p>
                <button id="btn-tenda-login" class="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 transition-all">
                    🚀 Entra amb el teu NIA
                </button>
            </div>
        `;
        document.getElementById('btn-tenda-login')?.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('open-login-modal'));
        });
        return;
    }

    const monedesDisponibles = student ? (student.monedes || 0) : 0;
    const monedesAcumulades = student ? (student.monedesAcumulades || 0) : 0;
    const isDirectTeacher = isTeacher && !state.previewStudent;
    const isBotigaOberta = state.isBotigaOberta(student ? student.classeId : null);

    // Catàleg oficial de beneficis carregat des de state / Supabase (ordenat per ordre i cost)
    const catalegActiu = (Array.isArray(state.beneficisCataleg) ? state.beneficisCataleg : [])
        .filter(b => b.actiu !== false)
        .slice()
        .sort((a, b) => ((a.ordre || 99) - (b.ordre || 99)) || ((a.cost_monedes || 1) - (b.cost_monedes || 1)));

    const RECOMPENSES = catalegActiu.map(b => ({
        id: b.id,
        nom: b.nom,
        descripcio: b.descripcio,
        icona: b.icona || '🎁',
        cost: b.cost_monedes || b.cost || 1,
        tipus: b.tipus === 'classe' ? 'Col·lectiu' : 'Individual'
    }));

    // Compres pròpies de l'alumne
    const myPurchases = student
        ? (state.beneficisAdquirits || []).filter(p => p.alumne_id === student.id)
        : [];

    const formatTendaDate = (iso) => {
        if (!iso) return '';
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit' }) + ' ' +
                d.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { return ''; }
    };

    const getPurchaseStatusBadge = (estat) => {
        if (estat === 'aprovat') return '<span class="px-2 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-[10px] font-black">✅ Aprovat</span>';
        if (estat === 'consumit') return '<span class="px-2 py-0.5 rounded-lg bg-blue-950/80 border border-blue-500/60 text-blue-300 text-[10px] font-black">🎉 Aplicat</span>';
        if (estat === 'rebutjat') return '<span class="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[10px] font-black">❌ Rebutjat (🪙 retornades)</span>';
        return '<span class="px-2 py-0.5 rounded-lg bg-amber-950/80 border border-amber-500/60 text-amber-300 text-[10px] font-black">🟡 Sol·licitat</span>';
    };

    const myPurchasesHtml = (student && myPurchases.length > 0) ? `
        <div class="mb-10 p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-xl">
            <div class="flex items-center justify-between gap-2 mb-4">
                <h3 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <span>🧾</span> Les meues compres i privilegis (${myPurchases.length})
                </h3>
                <span class="text-[11px] text-slate-400">Historial sincronitzat amb el professor</span>
            </div>
            <div class="space-y-2.5">
                ${myPurchases.map(p => {
                    const catItem = (state.beneficisCataleg || []).find(b => b.id === p.benefici_id);
                    const icona = catItem ? catItem.icona : '🎁';
                    const nom = catItem ? catItem.nom : p.benefici_id;
                    return `
                        <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xl flex-shrink-0">${icona}</div>
                                <div>
                                    <div class="text-xs sm:text-sm font-black text-white">${nom}</div>
                                    <div class="text-[11px] text-slate-400 flex flex-wrap items-center gap-2">
                                        <span>🪙 ${p.cost_monedes || 1} ${(p.cost_monedes || 1) === 1 ? 'CiberCoin' : 'CiberCoins'}</span>
                                        ${p.sol_licitat_el ? `<span>• ${formatTendaDate(p.sol_licitat_el)}</span>` : ''}
                                        ${p.notes_alumne ? `<span class="text-cyan-300 italic">• «${p.notes_alumne}»</span>` : ''}
                                    </div>
                                </div>
                            </div>
                            <div class="flex items-center gap-2 sm:justify-end">
                                ${getPurchaseStatusBadge(p.estat)}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    main.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <!-- Barra superior amb botó arrere -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-tenda-top-back" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
            </div>

            <!-- Capçalera Hero de la Tenda -->
            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950/70 via-slate-900 to-yellow-950/70 border border-amber-500/40 p-6 sm:p-8 mb-8 shadow-2xl">
                <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/50 border border-amber-500/40 text-amber-300 text-xs font-bold mb-3">
                            <span>🪙</span> Tenda Oficial de Recompenses Digitals
                        </div>
                        <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            ${student ? `El Racó de Recompenses de <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">${student.alies}</span> 🪙` : 'Tenda de Recompenses i Privilegis d\'Aula 🪙'}
                        </h1>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                            Bescanvia les teues <strong>CiberCoins</strong> (monedes digitals) per privilegis, comodins d'aula i avantatges cooperatius acordats amb el professorat!
                        </p>
                    </div>

                    <!-- Comptador de Monedes de l'Alumne -->
                    <div class="flex items-center gap-4 bg-slate-900/90 border border-amber-500/40 p-4 sm:p-5 rounded-2xl shadow-inner w-full md:w-auto min-w-[280px]">
                        <div class="relative flex-shrink-0">
                            <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30 animate-pulse">
                                🪙
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 text-left min-w-0">
                            <span class="text-[10px] font-black uppercase tracking-wider text-amber-300/80">El teu saldo actual</span>
                            <div class="flex items-baseline gap-1.5">
                                <span class="text-3xl font-black text-amber-300">${monedesDisponibles}</span>
                                <span class="text-xs font-bold text-amber-200/90">CiberCoins</span>
                            </div>
                            <span class="text-[10px] text-slate-400 mt-0.5">
                                Total aconseguides: <strong class="text-slate-200">${monedesAcumulades}</strong> monedes
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Botó per a tornar al Tauler -->
                <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button id="btn-tenda-tornar" class="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition">
                        <span>⬅️</span> Tornar al Mapa de la Missió
                    </button>
                    <div class="text-[11px] text-amber-300/90 font-bold flex items-center gap-1.5">
                        <span>🛡️</span> Saldo Paral·lel: Les monedes mai resten punts XP ni fan baixar de rang!
                    </div>
                </div>
            </div>

            <!-- Estat de la Tenda (Oberta o Tancada) -->
            ${isBotigaOberta ? `
                <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-slate-900/90 to-amber-950/40 border border-emerald-500/50 shadow-xl mb-8">
                    <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div class="flex items-center gap-4 text-center sm:text-left">
                            <div class="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg">
                                🛍️
                            </div>
                            <div>
                                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-1 border border-emerald-500/40">
                                    ✓ Tenda Oberta i Operativa
                                </div>
                                <h2 class="text-lg sm:text-xl font-black text-white">
                                    Tria el teu privilegi i canvia les teues CiberCoins!
                                </h2>
                                <p class="text-xs text-slate-300 mt-0.5">
                                    En confirmar una compra, el professor rebrà l'avís automàticament al seu panell per aplicar la millora a classe.
                                </p>
                            </div>
                        </div>
                        ${isDirectTeacher ? `
                            <button id="btn-tenda-go-admin-compres" class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black shadow-lg transition whitespace-nowrap cursor-pointer">
                                📋 Veure Compres al Panell Docent ➔
                            </button>
                        ` : ''}
                    </div>
                </div>
            ` : `
                <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/40 border-2 border-amber-500/60 shadow-xl mb-8 relative overflow-hidden">
                    <div class="flex flex-col sm:flex-row items-center gap-5">
                        <div class="w-16 h-16 rounded-2xl bg-amber-500/20 border-2 border-amber-400/80 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg shadow-amber-500/20">
                            🔒
                        </div>
                        <div class="text-center sm:text-left flex-1">
                            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-wider mb-2 border border-amber-500/40">
                                ⏸️ Tenda Pausada pel Professorat
                            </div>
                            <h2 class="text-xl font-black text-white mb-1">
                                La Tenda està tancada temporalment
                            </h2>
                            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                                Pots consultar tots els privilegis disponibles i el teu saldo. Quan el professor òbriga la tenda, podràs bescanviar les teues CiberCoins en 1 sol clic!
                            </p>
                        </div>
                    </div>
                </div>
            `}

            ${myPurchasesHtml}

            <!-- Catàleg de Privilegis Disponibles -->
            <div class="mb-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 class="text-lg font-black text-white flex items-center gap-2">
                            <span>🛍️</span> Catàleg Oficial de Privilegis d'Aula
                        </h3>
                        <p class="text-xs text-slate-400">
                            ${isBotigaOberta ? 'Polsa «Canviar» en qualsevol privilegi que pugues pagar amb les teues CiberCoins:' : 'Estes són les recompenses que podràs canviar quan la tenda estiga oberta:'}
                        </p>
                    </div>
                    <span class="text-xs font-bold px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                        Preus ajustats: 1 a 3 monedes • ${RECOMPENSES.length} privilegis
                    </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${RECOMPENSES.map(rec => {
                        const isPreviewSim = state.isPreviewSimulation();
                        const isOwnedPack = student && rec.id === 'BEN_PACK_AVATARS_1' && state.hasStudentUnlockedBenefici(student.id, rec.id);
                        const isOwnedVipTitle = student && rec.id === 'BEN_AVATAR_VIP' && state.hasStudentUnlockedBenefici(student.id, rec.id);
                        const isOwnedInstant = isOwnedPack || isOwnedVipTitle;
                        const canAfford = student && !isOwnedInstant && monedesDisponibles >= rec.cost;
                        const missingCoins = Math.max(0, rec.cost - monedesDisponibles);
                        let actionFooterHtml = '';
                        if (isOwnedPack) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-emerald-400 flex items-center gap-1">✅ Ja desbloquejat!</span>
                                <button type="button" class="btn-open-avatars-from-tenda px-3.5 py-1.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow transition cursor-pointer">
                                    🎭 Triar Avatar ➔
                                </button>
                            `;
                        } else if (isOwnedVipTitle) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-emerald-400 flex items-center gap-1">✅ Ja desbloquejat!</span>
                                <button type="button" class="btn-open-avatars-from-tenda px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow transition cursor-pointer">
                                    👑 Configurar Títol ➔
                                </button>
                            `;
                        } else if (!isBotigaOberta) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black text-amber-400/90 flex items-center gap-1">🔒 Tancada</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-500 cursor-not-allowed">Canviar ➔</button>
                            `;
                        } else if (isDirectTeacher) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-bold text-purple-300">👨‍🏫 Vista Docent</span>
                                <span class="text-[11px] font-black text-emerald-400">✓ Actiu per a l'alumnat</span>
                            `;
                        } else if (canAfford) {
                            actionFooterHtml = `
                                <span class="text-[10px] font-black ${isPreviewSim ? 'text-indigo-300' : 'text-emerald-400'} flex items-center gap-1">${isPreviewSim ? '🧪 Prova simulada' : '✓ Disponible per a tu!'}</span>
                                <button type="button" data-buy-id="${rec.id}" class="btn-buy-reward px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-md shadow-amber-500/20 hover:scale-105 transition cursor-pointer">
                                    Canviar (${rec.cost} 🪙) ➔
                                </button>
                            `;
                        } else {
                            actionFooterHtml = `
                                <span class="text-[10px] font-bold text-slate-500">Et falten ${missingCoins} 🪙</span>
                                <button disabled class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800/80 text-slate-500 border border-slate-700/60 cursor-not-allowed">
                                    Saldo insuficient
                                </button>
                            `;
                        }
                        return `
                        <div class="p-5 rounded-2xl bg-slate-900/90 border ${canAfford && isBotigaOberta ? 'border-amber-500/50 hover:border-amber-400 shadow-amber-950/30' : 'border-slate-800/90 hover:border-slate-700'} transition-all flex flex-col justify-between shadow-lg relative overflow-hidden group">
                            <div class="flex items-start justify-between gap-3 mb-3">
                                <div class="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    ${rec.icona}
                                </div>
                                <div class="flex flex-col items-end">
                                    <span class="px-2.5 py-1 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-300 text-xs font-black shadow-sm flex items-center gap-1">
                                        🪙 ${rec.cost} ${rec.cost === 1 ? 'CiberCoin' : 'CiberCoins'}
                                    </span>
                                    <span class="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                                        ${rec.tipus}
                                    </span>
                                </div>
                            </div>

                            <div class="mb-4">
                                <h4 class="text-sm font-black text-white mb-1">${rec.nom}</h4>
                                <p class="text-xs text-slate-400 leading-relaxed">${rec.descripcio}</p>
                            </div>

                            <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                                ${actionFooterHtml}
                            </div>
                        </div>
                    `;
                    }).join('')}
                </div>
            </div>

            <!-- Com s'aconsegueixen les Monedes Digitals -->
            <div class="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
                <h3 class="text-base font-black text-white flex items-center gap-2 mb-3">
                    <span>💡</span> Com s'aconsegueixen les CiberCoins a classe?
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 text-xs">
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🥇</span>
                            <strong class="text-white block mb-1">Superació de Blocs PRO (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Si acabes els continguts del Bloc amb una nota superior a 9 a Aules, rebràs la insígnia PRO i 1 moneda digital automàtica.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🏆</span>
                            <strong class="text-white block mb-1">Medalla d'Or al Kahoot (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Guanyar el 1r lloc a una partida competitiva de Kahoot a l'aula atorga la insígnia d'Or i 1 CiberCoin de prestigi.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">👑</span>
                            <strong class="text-white block mb-1">3 Últims Nivells N10-N12 (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Aconseguir els 3 rangs més alts del curs (N10 Arquitecte de Sistemes - 2.600 XP, N11 Ciberguardià Digital - 2.950 XP i N12 Llegenda Digital - 3.300 XP) recompensa amb 1 CiberCoin en cadascun.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">🔍</span>
                            <strong class="text-white block mb-1">Bounties i Reptes Secrets (+1 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                Ser el 1r a explorar la vitrina, avisar d'errades als materials (Debugger) o trobar respostes secretes a la xarxa atorga 1 CiberCoin extra.
                            </p>
                        </div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                        <div>
                            <span class="text-lg mb-1 block">💎</span>
                            <strong class="text-white block mb-1">Trofeu Platí 100% (+3 🪙)</strong>
                            <p class="text-slate-400 text-[11px] leading-snug">
                                L'alumnat d'excel·lència que desbloquege tots els mèrits del curs rebrà el Trofeu Platí i 3 valuoses monedes.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-tenda-top-back')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });
    document.getElementById('btn-tenda-tornar')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });
    document.getElementById('btn-tenda-go-admin-compres')?.addEventListener('click', () => {
        sound.playClick();
        window.dispatchEvent(new CustomEvent('open-admin-tab', { detail: { tab: 'compres' } }));
    });

    // Obrir selector d'avatars si ja té el pack comprat
    document.querySelectorAll('.btn-open-avatars-from-tenda').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            window.dispatchEvent(new CustomEvent('open-avatar-modal'));
        });
    });

    // Botons de compra de recompenses
    document.querySelectorAll('.btn-buy-reward').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!student) return;
            const recId = btn.getAttribute('data-buy-id');
            const rec = RECOMPENSES.find(r => r.id === recId);
            if (!rec) return;
            sound.playClick();
            openConfirmPurchaseModal(student, rec);
        });
    });
}

function openConfirmPurchaseModal(student, rec) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const currentCoins = student.monedes || 0;
    const afterCoins = Math.max(0, currentCoins - rec.cost);

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border-2 border-amber-500/60 rounded-3xl max-w-md w-full p-6 shadow-2xl text-slate-100">
                <div class="flex items-center gap-3.5 mb-4">
                    <div class="w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-500/50 flex items-center justify-center text-3xl flex-shrink-0">
                        ${rec.icona}
                    </div>
                    <div>
                        <span class="text-[10px] font-black uppercase tracking-wider text-amber-400">Confirmar bescanvi</span>
                        <h3 class="text-lg font-black text-white leading-tight">${rec.nom}</h3>
                    </div>
                </div>

                <p class="text-xs text-slate-300 leading-relaxed mb-4">${rec.descripcio}</p>

                <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 mb-4 flex items-center justify-between text-xs">
                    <span class="text-slate-400 font-bold">Saldo de CiberCoins:</span>
                    <span class="font-black text-amber-300">
                        🪙 ${currentCoins} <span class="text-slate-500 mx-1">➔</span> <span class="text-emerald-400">🪙 ${afterCoins}</span>
                    </span>
                </div>

                <div class="mb-4">
                    <label class="block text-[11px] font-bold text-slate-300 mb-1.5">
                        Detall o comentari per al professor (opcional):
                    </label>
                    <input id="input-purchase-notes" type="text" maxlength="120" placeholder="Ex: Per a la pràctica 4 / Tema: videojocs / Parella amb..." class="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none" />
                </div>

                <div id="purchase-error-msg" class="hidden mb-3 p-2.5 rounded-xl bg-rose-950/70 border border-rose-600/60 text-rose-200 text-xs font-bold"></div>

                <p class="text-[11px] text-emerald-300/90 mb-4 flex items-center gap-1.5">
                    <span>🛡️</span> Recorda: mai es resten punts XP ni baixes de nivell.
                </p>

                ${state.isPreviewSimulation() ? `
                    <div class="mb-4 p-2.5 rounded-xl bg-indigo-950/70 border border-indigo-500/50 text-indigo-200 text-[11px] font-bold">
                        🧪 Mode Previsualització: esta compra és només una simulació i NO es guardarà ni gastarà monedes reals.
                    </div>
                ` : ''}

                <div class="flex items-center gap-2.5">
                    <button type="button" id="btn-cancel-purchase" class="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition cursor-pointer">
                        Cancel·lar
                    </button>
                    <button type="button" id="btn-confirm-purchase" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                        ✅ Confirmar (-${rec.cost} 🪙)
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-cancel-purchase')?.addEventListener('click', () => {
        sound.playClick();
        container.innerHTML = '';
    });

    document.getElementById('btn-confirm-purchase')?.addEventListener('click', async () => {
        const confirmBtn = document.getElementById('btn-confirm-purchase');
        const notes = (document.getElementById('input-purchase-notes')?.value || '').trim();
        const errEl = document.getElementById('purchase-error-msg');
        if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.textContent = '⏳ Registrant compra...';
        }
        const res = await state.adquirirBenefici(student.id, rec.id, notes);
        if (!res || !res.ok) {
            sound.playError();
            if (errEl) {
                errEl.textContent = '⚠️ ' + (res?.error || 'No s\'ha pogut completar la compra.');
                errEl.classList.remove('hidden');
            }
            if (confirmBtn) {
                confirmBtn.disabled = false;
                confirmBtn.textContent = `✅ Confirmar (-${rec.cost} 🪙)`;
            }
            return;
        }

        // Mostrar confirmació festiva
        container.innerHTML = `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border-2 border-emerald-500/70 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl text-slate-100">
                    <div class="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                        ${rec.icona}
                    </div>
                    <h3 class="text-xl font-black text-white mb-1">${res.isPreview ? 'Compra simulada!' : 'Compra realitzada!'}</h3>
                    <p class="text-xs font-bold text-amber-300 mb-3">${rec.nom} (-${rec.cost} 🪙)</p>
                    <p class="text-xs text-slate-300 leading-relaxed mb-5">
                        ${res.isPreview
                            ? (rec.id === 'BEN_AVATAR_VIP'
                                ? '🧪 Mode Previsualització: el Títol VIP s\'ha desbloquejat en memòria! Pots provar a configurar-lo ara mateix sense gastar monedes reals ni tocar Supabase.'
                                : '🧪 Estàs en mode Previsualització: s\'ha simulat el flux de compra, però NO s\'ha guardat a Supabase ni s\'han gastat monedes reals.')
                            : (rec.id === 'BEN_PACK_AVATARS_1'
                                ? 'Els 6 nous avatars exclusius ja estan desbloquejats al teu perfil! Polsa el botó d\'ací baix per estrenar-ne un ara mateix.'
                                : (rec.id === 'BEN_AVATAR_VIP'
                                    ? 'El teu Títol Personalitzat VIP ja està desbloquejat! Polsa el botó d\'ací baix per escriure la teua etiqueta i triar color i icona.'
                                    : 'La teua sol·licitud ja apareix al panell del professor. Pots consultar l\'estat en qualsevol moment a «Les meues compres» ací mateix!'))}
                    </p>
                    <div class="flex flex-col gap-2">
                        ${rec.id === 'BEN_PACK_AVATARS_1' ? `
                            <button type="button" id="btn-purchase-open-avatars" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                                🎭 Estrenar el meu nou Avatar ara!
                            </button>
                        ` : (rec.id === 'BEN_AVATAR_VIP' ? `
                            <button type="button" id="btn-purchase-open-avatars" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                                👑 Configurar el meu Títol VIP ara!
                            </button>
                        ` : '')}
                        <button type="button" id="btn-close-purchase-ok" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg transition cursor-pointer">
                            Genial! Tornar a la Tenda
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('btn-purchase-open-avatars')?.addEventListener('click', () => {
            sound.playClick();
            container.innerHTML = '';
            renderTenda();
            window.dispatchEvent(new CustomEvent('open-avatar-modal'));
        });
        document.getElementById('btn-close-purchase-ok')?.addEventListener('click', () => {
            sound.playClick();
            container.innerHTML = '';
            renderTenda();
        });
    });
}

    // -------------------------------------------------------------
    // 7.4 MOTOR DE REPTES I ESCAPE ROOM
    // -------------------------------------------------------------
// Motor d'execució interactiu dels reptes didàctics

function renderRepteEngine() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const repteId = state.activeRepteId;
    if (!repteId) {
        state.setView('dashboard');
        return;
    }

    // Buscar el repte i el seu bloc
    let currentBloc = null;
    let currentRepte = null;
    for (const b of BLOCS) {
        const r = b.reptes.find(item => item.id === repteId);
        if (r) {
            currentBloc = b;
            currentRepte = r;
            break;
        }
    }

    if (!currentRepte) {
        state.setView('dashboard');
        return;
    }

    // Comprovar si el repte està obert per a l'alumne actual (o mode professor)
    if (!state.isRepteUnlocked(repteId)) {
        sound.playError();
        state.setView('dashboard');
        return;
    }

    // Si és el Tour Virtual o l'Escape Room Digital, delegar a motors especialitzats
    if (currentRepte.tipus === 'tour_virtual') {
        renderTourVirtual(main, currentBloc, currentRepte);
        return;
    }

    if (currentRepte.tipus === 'escape_room') {
        renderEscapeRoom(main, currentBloc, currentRepte);
        return;
    }

    const student = state.currentStudent;
    const progress = (student && state.progress[student.id] && state.progress[student.id][repteId]) || null;
    const isCompleted = progress && progress.completat;

    // Càlcul de punts del repte
    const repteWebXP = currentRepte.punts || 25;
    const repteAulesXP = currentRepte.aulesPunts || (currentRepte.id && currentRepte.id.startsWith('B2_') ? 50 : (currentRepte.id && currentRepte.id.startsWith('B3_') ? 100 : (currentRepte.id === 'B4_P2' ? 300 : (currentRepte.id === 'B4_P1' ? 100 : (currentRepte.id && currentRepte.id.startsWith('B5_') ? 300 : 50)))));
    const repteTotalXP = currentRepte.puntsTotals || (repteWebXP + repteAulesXP);
    const studentId = (student && student.id) || 'convidat';

    // 1. Escalfament / Activitat Inicial
    let escalfamentHtml = '';
    if (currentRepte.activitatInicial) {
        const ai = currentRepte.activitatInicial;
        const opcionsHtml = ai.opcions.map((opt, oIdx) => `
            <button data-warmup-idx="${oIdx}" data-correcta="${opt.correcta}" data-explicacio="${encodeURIComponent(opt.explicacio || '')}" class="btn-warmup-opt w-full text-left p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs sm:text-sm font-semibold text-slate-200 transition-all flex items-start justify-between gap-3">
                <span class="leading-relaxed">${opt.text}</span>
                <span class="feedback-icon text-base shrink-0"></span>
            </button>
        `).join('');

        escalfamentHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-orange-950/30 border border-amber-500/40 p-5 sm:p-7 shadow-xl shadow-amber-950/20">
                <div class="flex items-center gap-2.5 mb-2">
                    <span class="text-2xl">⚡</span>
                    <h3 class="text-base sm:text-lg font-black text-white">${ai.titol}</h3>
                </div>
                <p class="text-xs text-amber-300 font-medium mb-3">${ai.instruccions || ''}</p>
                <p class="text-xs sm:text-sm text-slate-200 font-bold mb-4 leading-relaxed">${ai.pregunta}</p>
                <div class="space-y-2.5">
                    ${opcionsHtml}
                </div>
                <div id="warmup-feedback" class="hidden mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed"></div>
            </div>
        `;
    }

    // 2. Guia de Treball amb Caselles de Verificació Integrades a Cada Pas
    let guiaWordHtml = '';
    let totalSteps = 0;
    let completedSteps = 0;
    const stepsStorageKey = `rdr_passos_${studentId}_${currentRepte.id}`;
    let savedPassos = {};
    try {
        savedPassos = JSON.parse(localStorage.getItem(stepsStorageKey) || '{}');
    } catch(e) {}

    if (currentRepte.guiaWord && currentRepte.guiaWord.passos) {
        totalSteps = currentRepte.guiaWord.passos.length;
        completedSteps = Object.values(savedPassos).filter(Boolean).length;
        const pct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

        // Generar targetes de conceptes de suport per a incrustar al pas 5
        let conceptesHtml = '';
        if (currentRepte.teoria && currentRepte.teoria.definicions) {
            const defs = currentRepte.teoria.definicions.map(d => `
                <div class="p-3.5 rounded-xl bg-slate-900/90 border border-blue-900/60 shadow-inner">
                    <span class="text-xs font-black text-blue-400 block mb-1">📌 ${d.terme}</span>
                    <p class="text-xs text-slate-300 leading-relaxed">${d.desc}</p>
                </div>
            `).join('');

            conceptesHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-blue-950/30 border border-blue-500/40">
                    <div class="flex items-center gap-2 mb-2.5 text-xs font-black uppercase tracking-wider text-blue-300">
                        <span>📖</span> Definicions Fonamentals de Suport (Llig-les i redacta-les amb les teues pròpies paraules):
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        ${defs}
                    </div>
                </div>
            `;
        }

        const passosHtml = currentRepte.guiaWord.passos.map((p, pIdx) => {
            const isChecked = !!savedPassos[pIdx];
            return `
                <div class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border ${isChecked ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'} transition-all">
                    <div class="flex items-start gap-3.5 mb-2.5">
                        <span class="w-7 h-7 rounded-xl ${isChecked ? 'bg-emerald-600/30 border border-emerald-400/50 text-emerald-300' : 'bg-blue-600/30 border border-blue-400/50 text-blue-300'} font-black text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                            ${p.num || (pIdx + 1)}
                        </span>
                        <div class="flex-1">
                            <strong class="text-white block font-bold text-xs sm:text-sm mb-1">${p.titol}</strong>
                            <p class="text-xs text-slate-300 leading-relaxed">${p.detall}</p>
                            ${p.consell ? `
                                <div class="mt-2.5 flex items-start gap-2 text-xs text-amber-200/95 bg-amber-950/30 border border-amber-800/40 rounded-xl p-2.5">
                                    <span class="text-sm shrink-0">💡</span>
                                    <span class="leading-relaxed">${p.consell}</span>
                                </div>
                            ` : ''}
                            ${p.revelarConceptes ? conceptesHtml : ''}
                        </div>
                    </div>

                    <!-- Casella de verificació integrada al peu de cada pas -->
                    <label class="pas-checkbox-label mt-3 flex items-start gap-3 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border ${isChecked ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-700/60'} transition cursor-pointer select-none">
                        <input type="checkbox" data-pas-idx="${pIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700 focus:ring-emerald-500">
                        <span class="text-xs sm:text-sm font-bold ${isChecked ? 'line-through text-slate-400' : 'text-emerald-300'} leading-relaxed flex-1">
                            ${p.casella}
                        </span>
                    </label>
                </div>
            `;
        }).join('');

        guiaWordHtml = `
            <div class="mb-8 rounded-3xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/40 p-5 sm:p-7 shadow-xl shadow-blue-950/30">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-blue-800/40 pb-4">
                    <div class="flex items-center gap-3">
                        <span class="text-3xl">📝</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${currentRepte.guiaWord.titol}</h3>
                            <p class="text-xs text-blue-300 font-medium">Llig cada pas, fes-lo al teu document de Word i marca la casella en acabar-lo</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="px-3.5 py-1.5 rounded-xl bg-blue-600/20 border border-blue-400/50 text-xs font-black text-blue-200 tracking-wide font-mono">
                            📁 ${currentRepte.guiaWord.arxiu || 'B2R1 - Dispositius Digitals.docx'}
                        </span>
                    </div>
                </div>

                <!-- Barra de progrés integrada dels passos -->
                <div class="mb-5 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400">Progrés del Document Oficial:</span>
                        <span id="passos-counter" class="text-xs font-black text-emerald-400 bg-emerald-950/60 border border-emerald-700/60 px-3 py-1 rounded-xl">
                            ${completedSteps} / ${totalSteps} passos completats (${pct}%)
                        </span>
                    </div>
                    <div class="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div id="passos-progress-bar" class="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300 rounded-full" style="width: ${pct}%"></div>
                    </div>
                </div>

                <div class="space-y-3.5">
                    ${passosHtml}
                </div>
            </div>
        `;
    }

    // 3. Activitats de Resum i Avaluació Final (amb Bloqueig/Desbloqueig i 1 Sol Intent)
    const allStepsCompleted = totalSteps > 0 && completedSteps === totalSteps;
    const testStorageKey = `rdr_test_${studentId}_${currentRepte.id}`;
    let savedTest = {};
    try {
        savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}');
    } catch(e) {}

    const activitatsLlista = currentRepte.activitatsAvaluacio || currentRepte.activitats || [];
    let finalTestHtml = '';

    if (activitatsLlista.length > 0) {
        // Càlcul de nota actual del test
        const totalPreguntes = activitatsLlista.length;
        let encerts = 0;
        let respostesTotals = 0;
        activitatsLlista.forEach((act, aIdx) => {
            if (savedTest[aIdx] !== undefined) {
                respostesTotals++;
                if (savedTest[aIdx].correcta) encerts++;
            }
        });

        const notaActual = respostesTotals > 0 ? ((encerts / totalPreguntes) * 10).toFixed(1) : '--';

        const activitatsRenders = activitatsLlista.map((act, actIdx) => {
            return renderEvaluationActivity(act, actIdx, savedTest[actIdx]);
        }).join('');

        finalTestHtml = `
            <div id="final-test-section" class="mt-8">
                ${allStepsCompleted ? `
                    <div id="final-test-unlocked" class="space-y-6 animate-fade-in">
                        <div class="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-teal-950/40 border border-emerald-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                            <div class="flex items-center gap-3">
                                <span class="text-3xl">🎯</span>
                                <div>
                                    <h3 class="text-base sm:text-lg font-black text-white">Test de Reforç i Avaluació Final</h3>
                                    <p class="text-xs text-emerald-300">Pensa bé abans de prémer: <strong>només disposes d'1 intent per pregunta</strong> per a fixar la teua nota!</p>
                                </div>
                            </div>
                            <div id="test-score-badge" class="px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-black text-amber-400 shrink-0 text-center shadow">
                                Nota del Test: <span class="text-white text-sm">${notaActual}</span> / 10 (${encerts}/${totalPreguntes} encerts)
                            </div>
                        </div>

                        ${activitatsRenders}
                    </div>
                ` : `
                    <div id="final-test-locked" class="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 text-center">
                        <div class="w-14 h-14 mx-auto mb-3 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl border border-slate-700">🔒</div>
                        <h3 class="text-base sm:text-lg font-black text-white">Activitats de Resum i Avaluació Final</h3>
                        <p class="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                            Completa i marca tots els passos de la guia del document Word per a desbloquejar el test final i registrar la teua nota.
                        </p>
                        <div id="test-locked-badge" class="mt-4 inline-block px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-black text-amber-400">
                            Portes ${completedSteps} de ${totalSteps} passos fets
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior de navegació del repte -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm" title="Puntuació Total del Repte">
                            🏆 ${repteTotalXP} XP Totals
                        </span>
                        <span class="text-[11px] font-bold text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2.5 py-1.5 rounded-xl hidden sm:inline-block" title="${repteWebXP} XP del qüestionari web + ${repteAulesXP} XP per l'entrega a Aules">
                            💻 ${repteWebXP} XP Web + 📄 ${repteAulesXP} XP Aules
                        </span>
                    </div>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Completat
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Títol del Repte -->
            <div class="bg-gradient-to-r from-slate-900 to-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center gap-2 text-xs font-black text-blue-400 uppercase tracking-widest mb-1.5">
                    ${currentBloc.icon} Bloc ${currentBloc.numero}: ${currentBloc.titol} • Repte ${currentRepte.numero || ''}
                </div>
                <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                    ${currentRepte.titol}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <!-- 1. Escalfament / Activitat Inicial -->
            ${escalfamentHtml}

            <!-- 2. Guia Oficial de Treball amb Caselles Integrades -->
            ${guiaWordHtml}

            <!-- 3. Activitats de Resum i Avaluació Final (Bloquejades fins a acabar la guia) -->
            ${finalTestHtml}

            <!-- Botó per a Finalitzar i Guardar Punts -->
            <div class="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span class="text-xs text-slate-400 text-center sm:text-left leading-relaxed">
                    Completa la guia i el test per a sumar <strong>+${repteWebXP} XP Web</strong>.<br/>
                    <span class="text-blue-300 text-[11px]">Recorda que en entregar la teua tasca a Aules el professor sumarà els <strong>+${repteAulesXP} XP restants</strong> (${repteTotalXP} XP totals).</span>
                </span>
                <button id="btn-submit-repte" class="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-950/50 hover:scale-105 transition-all">
                    Registrar el Repte i Sumar XP 🚀
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-submit-repte')?.addEventListener('click', () => {
        handleSubmitRepte(currentBloc.id, currentRepte.id, currentRepte.punts);
    });

    // Inicialitzar interactius
    setupRepteInteractions(currentRepte, studentId, totalSteps);
}

// Renderització d'una activitat d'avaluació amb suport d'1 sol intent
function renderEvaluationActivity(act, actIdx, savedAnswer) {
    const isLocked = savedAnswer !== undefined;

    if (act.tipus === 'quiz') {
        const opcionsHtml = act.opcions.map((opt, oIdx) => {
            let extraClass = 'bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-slate-200';
            let icon = '';

            if (isLocked) {
                if (oIdx === savedAnswer.opcioIdx) {
                    if (savedAnswer.correcta) {
                        extraClass = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                        icon = '✅';
                    } else {
                        extraClass = 'bg-rose-950/60 border-rose-500 text-rose-200';
                        icon = '❌';
                    }
                } else if (opt.correcta) {
                    extraClass = 'bg-emerald-950/30 border-emerald-700/60 text-emerald-300';
                    icon = '✓';
                } else {
                    extraClass = 'bg-slate-900 border-slate-800 text-slate-500';
                }
            }

            return `
                <button data-eval-act="${actIdx}" data-eval-opt="${oIdx}" data-correcta="${opt.correcta}" data-explicacio="${encodeURIComponent(opt.explicacio || '')}" ${isLocked ? 'disabled' : ''} class="btn-eval-opt w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-start justify-between gap-3 ${extraClass} ${isLocked ? 'cursor-default' : ''}">
                    <span class="leading-relaxed">${opt.text}</span>
                    <span class="feedback-icon text-base shrink-0">${icon}</span>
                </button>
            `;
        }).join('');

        let feedbackHtml = '';
        if (isLocked) {
            const exp = savedAnswer.explicacio || '';
            const isCorrect = savedAnswer.correcta;
            feedbackHtml = `
                <div class="mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed ${isCorrect ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-200' : 'bg-rose-950/60 border border-rose-800 text-rose-200'}">
                    <strong>${isCorrect ? 'Resposta correcta!' : 'Resposta incorrecta!'}</strong>
                    ${exp ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${exp}</p>` : ''}
                </div>
            `;
        } else {
            feedbackHtml = `<div id="eval-feedback-${actIdx}" class="hidden mt-3.5 p-3.5 rounded-xl text-xs font-semibold leading-relaxed"></div>`;
        }

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-black text-amber-400 uppercase tracking-wider">
                        ${act.titol || `Pregunta ${actIdx + 1}`}
                    </span>
                    ${isLocked ? `
                        <span class="text-[11px] font-black ${savedAnswer.correcta ? 'text-emerald-400' : 'text-rose-400'}">
                            ${savedAnswer.correcta ? 'Encertat (+Punts)' : 'Fallat (0 Punts)'}
                        </span>
                    ` : '<span class="text-[11px] font-bold text-slate-500">1 sol intent</span>'}
                </div>
                <p class="text-sm sm:text-base font-bold text-white mb-4 leading-relaxed">${act.pregunta}</p>
                <div class="space-y-2.5">${opcionsHtml}</div>
                ${feedbackHtml}
            </div>
        `;
    }

    if (act.tipus === 'classificador') {
        const categories = act.categories || ['Digital', 'Analògic'];
        const savedElements = (isLocked && savedAnswer.elements) || {};

        const itemsHtml = act.elements.map((el, elIdx) => {
            const elAnswer = savedElements[elIdx];
            const isElLocked = elAnswer !== undefined;

            const catButtons = categories.map(cat => {
                let btnClass = 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700';
                if (isElLocked) {
                    if (elAnswer.tria === cat) {
                        btnClass = elAnswer.correcta ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-rose-600 text-white border-rose-500';
                    } else if (cat.toLowerCase() === (el.categoria || el.tipus).toLowerCase()) {
                        btnClass = 'bg-emerald-950/40 text-emerald-300 border-emerald-800';
                    } else {
                        btnClass = 'bg-slate-900 text-slate-600 border-slate-800';
                    }
                }

                return `
                    <button data-eval-classif-act="${actIdx}" data-el-idx="${elIdx}" data-cat="${cat}" data-correct="${el.categoria || el.tipus}" ${isElLocked ? 'disabled' : ''} class="btn-eval-classif px-3 py-1.5 text-xs font-black rounded-xl transition-all border ${btnClass} ${isElLocked ? 'cursor-default' : ''}">
                        ${cat}
                    </button>
                `;
            }).join('');

            return `
                <div class="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span class="text-xs sm:text-sm font-bold text-slate-200">${el.nom}</span>
                    <div class="flex items-center gap-1.5 flex-wrap">${catButtons}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                <span class="text-[11px] font-black text-emerald-400 uppercase tracking-wider block mb-1">
                    ${act.titol || `Classificador Avaluat`}
                </span>
                <p class="text-xs text-slate-400 mb-4 leading-relaxed">${act.instruccions || 'Selecciona la categoria correcta a la primera:'}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${itemsHtml}</div>
            </div>
        `;
    }

    return '';
}

function setupRepteInteractions(currentRepte, studentId, totalSteps) {
    // 1. Escalfament interactiu
    document.querySelectorAll('.btn-warmup-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            const isCorrect = btn.getAttribute('data-correcta') === 'true';
            const rawExp = btn.getAttribute('data-explicacio') || '';
            const explicacio = decodeURIComponent(rawExp);
            const feedbackBox = document.getElementById('warmup-feedback');

            const siblings = btn.parentElement.querySelectorAll('.btn-warmup-opt');
            siblings.forEach(s => {
                s.classList.remove('border-emerald-500', 'bg-emerald-950/40', 'border-rose-500', 'bg-rose-950/40');
                s.querySelector('.feedback-icon').textContent = '';
            });

            if (isCorrect) {
                sound.playSuccess();
                btn.classList.add('border-emerald-500', 'bg-emerald-950/40');
                btn.querySelector('.feedback-icon').textContent = '✅';
                if (feedbackBox) {
                    feedbackBox.className = 'mt-3.5 p-3.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-800 text-emerald-200 animate-fade-in';
                    feedbackBox.innerHTML = `<strong>Molt bé! Resposta correcta.</strong> ${explicacio ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${explicacio}</p>` : ''}`;
                    feedbackBox.classList.remove('hidden');
                }
            } else {
                sound.playError();
                btn.classList.add('border-rose-500', 'bg-rose-950/40');
                btn.querySelector('.feedback-icon').textContent = '❌';
                if (feedbackBox) {
                    feedbackBox.className = 'mt-3.5 p-3.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-800 text-rose-200 animate-fade-in';
                    feedbackBox.innerHTML = `<strong>Torna-ho a provar!</strong> ${explicacio ? `<p class="mt-1 text-slate-300 font-normal leading-relaxed">${explicacio}</p>` : ''}`;
                    feedbackBox.classList.remove('hidden');
                }
            }
        });
    });

    // 2. Caselles de verificació integrades a cada pas de la guia
    const stepsStorageKey = `rdr_passos_${studentId}_${currentRepte.id}`;
    document.querySelectorAll('input[data-pas-idx]').forEach(chk => {
        chk.addEventListener('change', () => {
            let savedPassos = {};
            try { savedPassos = JSON.parse(localStorage.getItem(stepsStorageKey) || '{}'); } catch(e) {}
            const idx = chk.getAttribute('data-pas-idx');
            savedPassos[idx] = chk.checked;
            localStorage.setItem(stepsStorageKey, JSON.stringify(savedPassos));

            const label = chk.closest('.pas-checkbox-label');
            const textSpan = label.querySelector('span');
            const stepCard = label.closest('.rounded-2xl');

            if (chk.checked) {
                sound.playSuccess();
                label.classList.add('border-emerald-500/60', 'bg-emerald-950/20');
                textSpan.classList.add('line-through', 'text-slate-400');
                textSpan.classList.remove('text-emerald-300');
                if (stepCard) {
                    stepCard.classList.add('border-emerald-500/50', 'bg-emerald-950/10');
                    stepCard.classList.remove('border-slate-800');
                }
            } else {
                sound.playClick();
                label.classList.remove('border-emerald-500/60', 'bg-emerald-950/20');
                textSpan.classList.remove('line-through', 'text-slate-400');
                textSpan.classList.add('text-emerald-300');
                if (stepCard) {
                    stepCard.classList.remove('border-emerald-500/50', 'bg-emerald-950/10');
                    stepCard.classList.add('border-slate-800');
                }
            }

            // Recalcular passos
            const completed = Object.values(savedPassos).filter(Boolean).length;
            const pct = totalSteps > 0 ? Math.round((completed / totalSteps) * 100) : 0;
            const counter = document.getElementById('passos-counter');
            const bar = document.getElementById('passos-progress-bar');
            if (counter) counter.textContent = `${completed} / ${totalSteps} passos completats (${pct}%)`;
            if (bar) bar.style.width = `${pct}%`;

            const lockedBadge = document.getElementById('test-locked-badge');
            if (lockedBadge) lockedBadge.textContent = `Portes ${completed} de ${totalSteps} passos fets`;

            // Si s'han completat tots els passos, refrescar per a desbloquejar el test final
            if (completed === totalSteps) {
                renderRepteEngine();
            }
        });
    });

    // 3. Respostes d'1 sol intent per al test final
    const testStorageKey = `rdr_test_${studentId}_${currentRepte.id}`;
    let savedTest = {};
    try { savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}'); } catch(e) {}

    // A. Quiz d'avaluació
    document.querySelectorAll('.btn-eval-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            const actIdx = btn.getAttribute('data-eval-act');
            const optIdx = parseInt(btn.getAttribute('data-eval-opt'), 10);
            const isCorrect = btn.getAttribute('data-correcta') === 'true';
            const rawExp = btn.getAttribute('data-explicacio') || '';
            const explicacio = decodeURIComponent(rawExp);

            if (savedTest[actIdx] !== undefined) return; // Ja respost

            savedTest[actIdx] = {
                opcioIdx: optIdx,
                correcta: isCorrect,
                explicacio: explicacio
            };
            localStorage.setItem(testStorageKey, JSON.stringify(savedTest));

            // So
            if (isCorrect) sound.playSuccess();
            else sound.playError();

            // Refrescar per a aplicar l'estat bloquejat i actualitzar nota
            renderRepteEngine();
        });
    });

    // B. Classificador d'avaluació
    document.querySelectorAll('.btn-eval-classif').forEach(btn => {
        btn.addEventListener('click', () => {
            const actIdx = btn.getAttribute('data-eval-classif-act');
            const elIdx = btn.getAttribute('data-el-idx');
            const cat = btn.getAttribute('data-cat');
            const correct = btn.getAttribute('data-correct');

            if (!savedTest[actIdx]) {
                savedTest[actIdx] = { elements: {} };
            }
            if (savedTest[actIdx].elements[elIdx] !== undefined) return;

            const isCorrect = cat.toLowerCase() === correct.toLowerCase();
            savedTest[actIdx].elements[elIdx] = {
                tria: cat,
                correcta: isCorrect
            };

            // Comprovar si s'han respost tots els elements per a determinar la correcta global de l'activitat
            const totalElements = (currentRepte.activitatsAvaluacio[actIdx].elements || []).length;
            const resposts = Object.keys(savedTest[actIdx].elements).length;
            if (resposts === totalElements) {
                const totalCorrects = Object.values(savedTest[actIdx].elements).filter(e => e.correcta).length;
                savedTest[actIdx].correcta = totalCorrects >= Math.ceil(totalElements * 0.7);
            }

            localStorage.setItem(testStorageKey, JSON.stringify(savedTest));

            if (isCorrect) sound.playSuccess();
            else sound.playError();

            renderRepteEngine();
        });
    });
}

function handleSubmitRepte(blocId, repteId, puntsMax) {
    if (!state.currentStudent) {
        window.dispatchEvent(new CustomEvent('open-login-modal'));
        return;
    }

    const studentId = state.currentStudent.id;
    const testStorageKey = `rdr_test_${studentId}_${repteId}`;
    let savedTest = {};
    try { savedTest = JSON.parse(localStorage.getItem(testStorageKey) || '{}'); } catch(e) {}

    // Calcular nota del test
    const actList = (BLOCS.find(b => b.id === blocId)?.reptes.find(r => r.id === repteId)?.activitatsAvaluacio) || [];
    const totalActs = actList.length || 1;
    let encerts = 0;
    actList.forEach((a, idx) => {
        if (savedTest[idx] && savedTest[idx].correcta) encerts++;
    });

    const nota = totalActs > 0 ? Number(((encerts / totalActs) * 10).toFixed(1)) : 10;
    const puntsAconseguits = Math.round((nota / 10) * puntsMax);

    state.completeRepte(blocId, repteId, puntsAconseguits, { nota: nota, encerts: encerts, total: totalActs });

    // Modal de celebració amb la nota oficial aconseguida
    const container = document.getElementById('modal-container');
    if (container) {
        container.innerHTML = `
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                <div class="bg-slate-900 border border-emerald-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                    <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                        🎉
                    </div>
                    <h3 class="text-xl font-black text-white">Repte Completat!</h3>
                    <div class="my-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700">
                        <span class="text-xs text-slate-400 block mb-0.5">La teua Nota al Test Final:</span>
                        <span class="text-2xl font-black text-emerald-400">${nota} / 10</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                        Has aconseguit <strong class="text-amber-400">+${puntsAconseguits} XP Web</strong> per al teu rànquing.<br/>
                        <span class="text-[11px] text-blue-300 mt-1.5 block">Recorda entregar la teua tasca a Aules per a sumar la insígnia oficial i la resta de punts!</span>
                    </p>
                    <button id="modal-celebrate-close" class="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                        Continuar la Missió ➔
                    </button>
                </div>
            </div>
        `;
        document.getElementById('modal-celebrate-close')?.addEventListener('click', () => {
            container.innerHTML = '';
            state.setView('dashboard');
        });
    }
}

// =========================================================================
// RENDERITZADOR DE TOUR VIRTUAL (B1_R0)
// =========================================================================
function renderTourVirtual(main, currentBloc, currentRepte) {
    const student = state.currentStudent;
    const studentId = student ? student.id : 'convidat';
    const progress = student && state.progress[student.id] && state.progress[student.id][currentRepte.id];
    const isCompleted = progress && progress.completat;

    const passos = currentRepte.passosTour || [];
    const quiz = currentRepte.quizTour || [];

    // Definició dels mockups visuals enriquits per a cadascun dels 6 passos
    const renderVisualMockupForStep = (pasNum) => {
        if (pasNum === 1) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-blue-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-blue-300 mb-2">
                        <span>🔍 Captura Visual: La Barra Superior D'Esquerra a Dreta</span>
                        <span class="text-amber-400 font-bold">Tres Zones Clau</span>
                    </div>

                    <!-- Mockup fidel de la barra -->
                    <div class="flex flex-col lg:flex-row items-center justify-between gap-2.5 p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                        <!-- Zona 1: Arrere i Inici -->
                        <div class="flex items-center gap-2 p-1.5 rounded-xl bg-blue-950/60 border border-blue-500/50" title="Zona 1: Botó Arrere i Logotip per tornar al Tauler">
                            <span class="px-2 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-[10px] font-black">⬅️ Arrere</span>
                            <span class="text-xl">⚡</span>
                            <div class="text-left">
                                <span class="text-xs font-black text-blue-200 block leading-tight">RELACIONS DIGITALS</span>
                                <span class="text-[9px] text-slate-400 font-semibold">1r ESO • Inici ➔</span>
                            </div>
                        </div>

                        <!-- Zona 2: Enllaços en 1 única paraula -->
                        <div class="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60" title="Zona 2: Accessos directes de navegació">
                            <span class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-extrabold shadow-sm">🗺️ Reptes</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 border border-amber-600/40 text-[11px] font-bold">⌨️ Gimnàs</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-indigo-300 border border-indigo-600/40 text-[11px] font-bold">🏆 Rànquing</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-purple-300 border border-purple-600/40 text-[11px] font-bold">🏅 Vitrina</span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-yellow-300 border border-yellow-600/40 text-[11px] font-bold">🪙 Tenda</span>
                        </div>

                        <!-- Zona 3: Perfil compacte amb punts baix de la barra -->
                        <div class="flex items-center gap-2 p-1.5 rounded-xl bg-indigo-950/60 border border-indigo-500/50" title="Zona 3: El teu perfil, rang, medalla destacada i àlies protegit">
                            <span class="text-xs p-1 rounded bg-slate-800 text-slate-300" title="Control de So">🔊</span>
                            <span class="text-xl" title="El teu Avatar">🤖</span>
                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 font-black text-amber-400 border border-amber-500 shadow-sm" title="Emblema de Rang N1-N12">👑 N1</span>
                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-500/80 font-black flex items-center gap-0.5 shadow-sm" title="Insígnia Destacada Pública">
                                <span>⭐</span> Destacada
                            </span>
                            <div class="text-left min-w-[85px]">
                                <div class="flex items-center gap-1">
                                    <span class="text-xs font-black text-white">CiberJoan</span>
                                    <span class="text-[9px] px-1 rounded bg-blue-900 text-blue-200 font-bold">1B</span>
                                </div>
                                <div class="flex items-center justify-between gap-1">
                                    <span class="text-[10px] text-amber-400 font-black leading-none">⚡ 150 XP</span>
                                    <span class="text-[9px] font-black text-amber-300 px-1 rounded bg-amber-950 border border-amber-500/60">🪙 3</span>
                                </div>
                                <div class="w-full bg-slate-950 rounded-full h-1 mt-1 border border-slate-700 overflow-hidden">
                                    <div class="bg-gradient-to-r from-blue-500 to-emerald-400 h-1 w-3/4"></div>
                                </div>
                                <span class="text-[8px] text-slate-400 font-medium tracking-tight block mt-0.5">Falten 50 XP per a N2</span>
                            </div>
                            <span class="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-800 font-semibold">Eixir</span>
                        </div>
                    </div>

                    <div class="mt-2.5 p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                        <span class="text-base">🛡️</span>
                        <span><strong>Privadesa Protegida:</strong> A la barra apareix sempre el teu <u>Àlies i Grup</u> (mai el teu nom real ni el teu NIA públicament) per protegir la teua identitat digital davant de la resta de companys!</span>
                    </div>

                    <!-- Mini Activitat Interactiva de Relacionar del Pas 1 -->
                    <div class="mt-4 p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/50 shadow-lg">
                        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-indigo-900/50">
                            <div>
                                <h5 class="text-xs sm:text-sm font-black text-white flex items-center gap-2">
                                    <span>🧩</span> Activitat Pràctica: Relaciona cada part de la Barra amb la seua funció
                                </h5>
                                <p class="text-[11px] text-slate-300 mt-0.5">Clica sobre un element de l'esquerra i després clica la seua funció corresponent a la dreta per a emparellar-los:</p>
                            </div>
                            <span id="match-counter" class="text-xs font-black px-3 py-1 rounded-full bg-indigo-900 text-indigo-200 border border-indigo-400/50 whitespace-nowrap shadow-sm">
                                0 / 9 Parelles
                            </span>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="match-activity-grid">
                            <!-- Columna Elements -->
                            <div class="space-y-2" id="match-col-items"></div>
                            <!-- Columna Definicions -->
                            <div class="space-y-2" id="match-col-defs"></div>
                        </div>

                        <div id="match-success-banner" class="hidden mt-3 p-3 rounded-xl bg-emerald-950/90 border border-emerald-500 text-emerald-200 text-xs font-bold text-center animate-fade-in shadow-lg">
                            🎉 Enhorabona! Has dominat i relacionat correctament tots els elements de la barra superior!
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 2) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-indigo-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-indigo-300 mb-2">
                        <span>🔍 Captura Visual: Com accedir i utilitzar el Tauler de Reptes</span>
                        <span class="text-cyan-400">Accés: «🗺️ Reptes» o Logotip ⚡</span>
                    </div>

                    <!-- Mockup de l'Hero i Pestanyes de Blocs -->
                    <div class="space-y-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
                        <!-- Botó Hero Destacat -->
                        <div class="p-3.5 rounded-xl bg-gradient-to-r from-blue-900/80 via-indigo-900/80 to-purple-900/80 border-2 border-amber-400 shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div class="text-left">
                                <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold inline-block mb-1">
                                    ⭐ BOTÓ D'ACCIÓ RÀPIDA (HERO)
                                </span>
                                <h5 class="text-sm font-black text-white leading-tight">Accés Immediat al Repte de hui</h5>
                                <p class="text-[11px] text-blue-200">En 1 sol clic comences a treballar directament sense perdre temps buscant!</p>
                            </div>
                            <span class="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-xs shadow-md border border-blue-400/50 whitespace-nowrap animate-pulse">
                                🚀 Començar el Repte de hui ➔
                            </span>
                        </div>

                        <!-- Mockup del Nou Panell de Seguiment de Tasques (28 caselles) -->
                        <div class="p-3.5 rounded-xl bg-slate-950/90 border border-emerald-500/50 shadow-md text-left">
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <div class="flex items-center gap-1.5 text-xs font-black text-emerald-300">
                                    <span>📋</span> Nou: Panell de Tasques Curriculars (28 Caselles)
                                </div>
                                <span class="text-xs font-bold text-amber-300">11/28 superades (39%)</span>
                            </div>
                            <div class="flex items-center gap-1 overflow-x-auto pb-1">
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_R0: Tour Virtual - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A1: Mailer - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A2: Auler - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#c9302c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A3: Perfilat - No superada (Tasca passada)">✗</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A4: OneDriver - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A5: Horari Digital - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#c9302c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A6: Connectat - No superada (Tasca passada)">✗</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-300/40 flex items-center justify-center text-[10px]" title="B1_A7: Avatar Creat - Pendent"></span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A8: Investigador - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A9: Cibersegur - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-300/40 flex items-center justify-center text-[10px]" title="B1_A10: Netiquetat - Pendent"></span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-300/40 flex items-center justify-center text-[10px]" title="B1_A11: Influencer - Pendent"></span>
                                <span class="w-6 h-6 rounded bg-[#5cb85c] text-white flex items-center justify-center font-black text-[10px] shadow" title="B1_A12: Test Superat - Superada">✓</span>
                                <span class="w-6 h-6 rounded bg-[#004b87] text-blue-300/40 flex items-center justify-center text-[10px]" title="B1_FINAL: Escape Room - Pendent"></span>
                                <span class="text-xs font-bold text-slate-400 pl-1">...fins a 28!</span>
                            </div>
                            <p class="text-[10px] text-slate-400 mt-1">
                                🟩 Verd amb ✓ = Superada (≥ 5) • 🟥 Roig amb ✗ = No superada (tasca passada a Aules) • 🟦 Blau = Pendent futura • Passa el ratolí per veure el nom de cada tasca!
                            </p>
                        </div>

                        <!-- Selector de Blocs -->
                        <div class="pt-2">
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                                📂 Navegació per Blocs del Curs (5 Pestanyes Sense Scroll):
                            </span>
                            <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center">
                                <div class="p-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-black border-2 border-cyan-400 shadow-md">
                                    ✨ Bloc 1: Identitat (Actiu)
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    🔒 Bloc 2: Dispositius
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 3: Buscadors
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 4: Presentacions
                                </div>
                                <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 text-slate-400 text-[11px] font-bold">
                                    Bloc 5: Codi
                                </div>
                            </div>
                        </div>

                        <!-- Targeta de Repte d'Exemple -->
                        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-left">
                            <div class="flex items-center gap-2.5">
                                <span class="text-xl">🗺️</span>
                                <div>
                                    <span class="text-xs font-bold text-white block">Repte 0: Tour Virtual</span>
                                    <span class="text-[10px] text-slate-400">Recorregut interactiu i coneixement de la plataforma</span>
                                </div>
                            </div>
                            <span class="px-2.5 py-1 rounded-lg bg-blue-950/80 text-blue-300 border border-blue-600 text-xs font-black">
                                ⚡ +25 XP
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 3) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-amber-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-amber-300 mb-2">
                        <span>🔍 Captura Visual: On polsar per anar a la Vitrina i Destacar Medalles</span>
                        <span class="text-amber-400">Dos accessos directes</span>
                    </div>

                    <!-- Indicador d'on clicar a la barra -->
                    <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 mb-3">
                        <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                            👆 On has de polsar a la Barra Superior per entrar a la teua Vitrina:
                        </span>
                        <div class="flex flex-wrap items-center gap-2.5">
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950 border-2 border-purple-400 text-purple-200 text-xs font-black ring-4 ring-purple-500/30">
                                <span>🏅</span> Enllaç «Vitrina» a la barra
                            </div>
                            <span class="text-xs text-slate-500 font-bold">o també</span>
                            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950 border-2 border-amber-400 text-amber-300 text-xs font-black ring-4 ring-amber-500/30">
                                <span>👑</span> Sobre el teu Emblema de Rang / Estrela
                            </div>
                        </div>
                    </div>

                    <!-- Mockup de la Targeta d'Insígnia amb botó Destacar -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
                        <div class="p-3 rounded-xl bg-gradient-to-b from-purple-950/50 to-slate-900 border border-purple-500/60 shadow-lg relative flex flex-col justify-between">
                            <div class="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[9px] shadow flex items-center gap-1">
                                <span>⭐</span> Destacada Pública
                            </div>
                            <div class="flex items-center gap-3 mb-2">
                                <div class="w-12 h-12 rounded-xl bg-slate-950 border border-amber-400 flex items-center justify-center text-2xl shadow">
                                    🛡️
                                </div>
                                <div class="text-left">
                                    <span class="text-xs font-black text-white block">Mentor Digital</span>
                                    <span class="text-[10px] text-amber-300 font-bold">+50 XP • Mèrit Especial</span>
                                </div>
                            </div>
                            <button type="button" class="mt-2 w-full py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border-2 border-amber-400 text-xs font-black flex items-center justify-center gap-1 ring-2 ring-amber-400/50 animate-pulse">
                                <span>⭐</span> Insígnia Destacada (Visible per tots)
                            </button>
                        </div>

                        <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800 opacity-60 flex flex-col justify-between text-left">
                            <div class="flex items-center gap-3 mb-2">
                                <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl text-slate-500">
                                    🔒
                                </div>
                                <div>
                                    <span class="text-xs font-bold text-slate-400 block">Velocista de Teclat</span>
                                    <span class="text-[10px] text-slate-500">Supera 10 nivells de mecanografia</span>
                                </div>
                            </div>
                            <span class="text-[10px] font-bold text-slate-500 py-1">🔒 Bloquejada (Pendent d'assolir)</span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 4) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-emerald-300 mb-2">
                        <span>🔍 Captura Visual: El Rànquing, el Podi i els Filtres Avançats</span>
                        <span class="text-teal-400">Accés: «🏆 Rànquing»</span>
                    </div>

                    <div class="space-y-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-left">
                        <!-- Podi de 3 Columnes Mockup -->
                        <div class="grid grid-cols-3 gap-2 max-w-sm mx-auto text-center items-end py-2">
                            <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 h-24 flex flex-col justify-between">
                                <span class="text-lg">🥈</span>
                                <span class="text-[10px] font-extrabold text-white truncate">PixelMarc</span>
                                <span class="text-[10px] font-black text-amber-400">250 XP</span>
                            </div>
                            <div class="p-2.5 rounded-xl bg-gradient-to-b from-amber-950/70 to-slate-900 border-2 border-amber-400 h-28 flex flex-col justify-between shadow-lg">
                                <span class="text-xl">🥇</span>
                                <span class="text-[11px] font-black text-amber-300 truncate">CiberJoan ⭐</span>
                                <span class="text-xs font-black text-amber-400">325 XP</span>
                            </div>
                            <div class="p-2 rounded-xl bg-slate-800/90 border border-slate-700 h-20 flex flex-col justify-between">
                                <span class="text-lg">🥉</span>
                                <span class="text-[10px] font-extrabold text-white truncate">TecnoLaura</span>
                                <span class="text-[10px] font-black text-amber-400">200 XP</span>
                            </div>
                        </div>

                        <!-- Filtres Explicats -->
                        <div class="border-t border-slate-800 pt-2.5">
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                                🔘 Filtres del Rànquing:
                            </span>
                            <div class="flex flex-wrap gap-1.5 mb-2.5">
                                <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-bold">🌍 Global 1r d'ESO</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">🏫 La meua Classe (BCE/FG/AD)</span>
                                <span class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">👥 El meu Grup (1B, 1C...)</span>
                            </div>

                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                                🔘 Filtres de la Vitrina:
                            </span>
                            <div class="flex flex-wrap gap-1.5">
                                <span class="px-2 py-0.5 rounded-md bg-purple-900/60 text-purple-200 border border-purple-700 text-[9px] font-bold">Totes</span>
                                <span class="px-2 py-0.5 rounded-md bg-emerald-900/60 text-emerald-200 border border-emerald-700 text-[9px] font-bold">Meues (18/60)</span>
                                <span class="px-2 py-0.5 rounded-md bg-indigo-900/60 text-indigo-200 border border-indigo-700 text-[9px] font-bold">👑 Nivells N1-N12</span>
                                <span class="px-2 py-0.5 rounded-md bg-amber-900/60 text-amber-200 border border-amber-700 text-[9px] font-bold">🏆 Blocs i PRO</span>
                                <span class="px-2 py-0.5 rounded-md bg-blue-900/60 text-blue-200 border border-blue-700 text-[9px] font-bold">💻 Curriculars</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 5) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-pink-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-pink-300 mb-2">
                        <span>🔍 Captura Visual: El Gimnàs i les Normes d'Aula</span>
                        <span class="text-rose-400 font-bold">Accés: «⌨️ Gimnàs»</span>
                    </div>

                    <!-- Avís de gimnàs en preparació -->
                    <div class="p-3 rounded-xl bg-amber-950/60 border border-amber-500/70 text-amber-200 text-xs mb-3 flex items-start gap-2.5 text-left shadow-md">
                        <span class="text-xl shrink-0">🚧</span>
                        <div>
                            <strong class="text-white block mb-0.5 uppercase tracking-wide">PRÒXIMAMENT DISPONIBLE:</strong>
                            El Gimnàs està actualment en fase de preparació i ampliació pel professor. S'obrirà pròximament a mesura que avance el curs!
                        </div>
                    </div>

                    <!-- Avís de norma d'aula estricta -->
                    <div class="p-3 rounded-xl bg-rose-950/60 border border-rose-600/70 text-rose-200 text-xs mb-3 flex items-start gap-2.5 text-left">
                        <span class="text-xl shrink-0">⛔</span>
                        <div>
                            <strong class="text-rose-300 block mb-0.5 uppercase tracking-wide">NORMA D'OR DE L'AULA D'INFORMÀTICA:</strong>
                            El Gimnàs és una eina d'ampliació pedagògica <u>ÚNICAMENT permesa quan ja has acabat i entregat la tasca de classe</u>. Si no has finalitzat el repte de hui, està prohibit obrir el gimnàs!
                        </div>
                    </div>

                    <!-- Mockup de nivells i teclat -->
                    <div class="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-left">
                        <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                            ⌨️ Selector dels 15 Nivells (Desbloquejats en blocs de 5 en 5 pel professor):
                        </span>
                        <div class="flex flex-wrap gap-1.5 mb-3">
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-500 border border-slate-800 text-xs font-bold flex items-center gap-1 opacity-70">
                                🔒 Nivell 1 (Pendent d'obrir)
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-500 border border-slate-800 text-xs font-bold flex items-center gap-1 opacity-70">
                                🔒 Nivell 2
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-500 border border-slate-800 text-xs font-bold flex items-center gap-1 opacity-70">
                                🔒 Nivell 3
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-500 border border-slate-800 text-xs font-bold flex items-center gap-1 opacity-70">
                                🔒 Nivell 4
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-500 border border-slate-800 text-xs font-bold flex items-center gap-1 opacity-70">
                                🔒 Nivell 5
                            </span>
                        </div>

                        <!-- Mini Teclat visual QWERTY de colors -->
                        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center font-mono text-[10px] text-slate-300">
                            <div class="flex justify-center gap-1 mb-1">
                                <span class="px-1.5 py-0.5 rounded bg-slate-800">Q</span><span class="px-1.5 py-0.5 rounded bg-slate-800">W</span><span class="px-1.5 py-0.5 rounded bg-slate-800">E</span><span class="px-1.5 py-0.5 rounded bg-slate-800">R</span><span class="px-1.5 py-0.5 rounded bg-slate-800">T</span><span class="px-1.5 py-0.5 rounded bg-slate-800">Y</span><span class="px-1.5 py-0.5 rounded bg-slate-800">U</span><span class="px-1.5 py-0.5 rounded bg-slate-800">I</span><span class="px-1.5 py-0.5 rounded bg-slate-800">O</span><span class="px-1.5 py-0.5 rounded bg-slate-800">P</span>
                            </div>
                            <div class="flex justify-center gap-1 mb-1">
                                <span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">A</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">S</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">D</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">F</span>
                                <span class="px-1.5 py-0.5 rounded bg-slate-800">G</span><span class="px-1.5 py-0.5 rounded bg-slate-800">H</span>
                                <span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">J</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">K</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">L</span><span class="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black shadow">Ñ</span>
                            </div>
                            <span class="text-[9px] text-amber-400 font-sans block mt-1">Col·locació dels 8 dits a la fila guia: aprén a escriure sense mirar el teclat!</span>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 6) {
            return `
                <div class="mt-4 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-yellow-500/40 shadow-inner">
                    <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-yellow-300 mb-2">
                        <span>🔍 Captura Visual: Com accedir a la Tenda i utilitzar les CiberCoins</span>
                        <span class="text-amber-400 font-bold">Nova Secció: «🪙 Tenda»</span>
                    </div>

                    <!-- Indicador d'on polsar a la barra superior -->
                    <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 mb-3 text-left">
                        <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                            👆 On has de polsar a la Barra Superior per a entrar a la teua Tenda:
                        </span>
                        <div class="flex flex-wrap items-center gap-3">
                            <div class="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-950/90 border-2 border-amber-400 text-amber-300 text-xs font-black ring-4 ring-amber-500/30 animate-pulse shadow-md">
                                <span>🪙</span> Enllaç «🪙 Tenda» al menú central de navegació
                            </div>
                            <span class="text-xs text-slate-500 font-bold">o també</span>
                            <div class="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-950 border-2 border-yellow-400 text-yellow-300 text-xs font-black ring-4 ring-yellow-500/30 shadow-md">
                                <span>🪙</span> Sobre el teu Comptador de Monedes al perfil (a la dreta)
                            </div>
                        </div>
                    </div>

                    <!-- Cartell d'estat de la Tenda -->
                    <div class="p-3 rounded-xl bg-amber-950/60 border border-amber-500/70 text-amber-200 text-xs mb-3 flex items-start gap-2.5 text-left shadow-md">
                        <span class="text-xl shrink-0">🚧</span>
                        <div>
                            <strong class="text-white block mb-0.5 uppercase tracking-wide">ESTAT ACTUAL: EN CONSTRUCCIÓ I DISSENY</strong>
                            La Tenda està en preparació pel professorat per a establir les dates i normes dels privilegis. Pots anar acumulant CiberCoins i molt prompte podràs bescanviar-les!
                        </div>
                    </div>

                    <div class="space-y-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-yellow-950/40 border border-amber-500/50 text-left">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-2xl shadow-lg shadow-amber-500/40 shrink-0">
                                🪙
                            </div>
                            <div>
                                <span class="text-xs font-black uppercase tracking-wider text-amber-300 block">Monedes Digitals (CiberCoins)</span>
                                <p class="text-xs text-slate-200">Saldo paral·lel per a bescanviar beneficis i privilegis cooperatius a l'aula.</p>
                            </div>
                        </div>

                        <!-- Principi Clau -->
                        <div class="p-2.5 rounded-xl bg-amber-950/70 border border-amber-500/60 text-amber-200 text-xs">
                            ⚖️ <strong>Principi Inviolable:</strong> Les monedes mai resten punts XP ni fan baixar de nivell o rang. El teu prestigi i veterania (N1 a N12) són permanents!
                        </div>

                        <!-- Botiga de Privilegis Mockup -->
                        <div>
                            <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1.5">
                                🛍️ Exemples de la Futura Botiga de Privilegis TIC (Preus reals: 1 o 2 monedes):
                            </span>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <span class="text-base">🎵</span>
                                        <span class="text-xs font-bold text-white">Triar música ambiental de treball</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600">🪙 1 moneda</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <span class="text-base">👥</span>
                                        <span class="text-xs font-bold text-white">Triar company en una sessió de pràctiques</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600">🪙 1 moneda</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <span class="text-base">🎮</span>
                                        <span class="text-xs font-bold text-white">Temps extra de reptes / jocs educatius</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600">🪙 2 monedes</span>
                                </div>
                                <div class="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <span class="text-base">🏆</span>
                                        <span class="text-xs font-bold text-white">Proposar una partida especial de Kahoot</span>
                                    </div>
                                    <span class="px-2 py-0.5 rounded-lg bg-amber-950 text-amber-300 font-black text-xs border border-amber-600">🪙 2 monedes</span>
                                </div>
                            </div>
                            <p class="text-[10px] text-amber-300/80 mt-2 text-center">
                                ⭐ Les monedes són poques i preuades. S'aconsegueixen d'una en una (Blocs PRO, Kahoot Or, 3 últims nivells N10-N12, reptes especials i Trofeu Platí) i els beneficis costen 1 o 2!
                            </p>
                        </div>
                    </div>
                </div>
            `;
        }

        if (pasNum === 7) {
            return `
                <div class="mt-4 p-4 rounded-2xl bg-slate-950 border border-rose-700/50 shadow-inner space-y-3">
                    <div class="text-[10px] font-black text-rose-300 uppercase tracking-wider">🛡️ Resum del Reglament de Convivència (sempre visible al peu de la Vitrina):</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                        <div class="p-3 rounded-xl bg-amber-950/30 border border-amber-600/40">
                            <span class="font-black text-amber-300 block mb-1">🟡 Progressives (5 avisos → 14 dies bloqueig)</span>
                            <ul class="text-slate-300 space-y-0.5 text-[10px]">
                                <li>• <strong>El Pesat / Fora de Joc / Trencacables:</strong> -10 XP/avís (-50 XP)</li>
                                <li>• <strong>Mòbilmaníac:</strong> -20 XP/avís (-100 XP)</li>
                            </ul>
                        </div>
                        <div class="p-3 rounded-xl bg-rose-950/40 border border-rose-600/50">
                            <span class="font-black text-rose-300 block mb-1">🔴 Directes (Aplicació immediata)</span>
                            <ul class="text-slate-300 space-y-0.5 text-[10px]">
                                <li>• <strong>Absent / Escapista / El Fotocòpia:</strong> -50 XP (🔒 7 dies)</li>
                                <li>• <strong>El Troll (falta greu):</strong> -100 XP (🔒 TOT EL CURS)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }

        return '';
    };

    const passosHtml = passos.map(p => `
        <div class="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-md">
            <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${p.color} text-2xl flex items-center justify-center shrink-0 shadow-lg">
                    ${p.icon}
                </div>
                <div class="flex-1 min-w-0">
                    <span class="text-[11px] font-black uppercase tracking-wider text-slate-400 block mb-1">Estació ${p.pas}</span>
                    <h4 class="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">${p.titol}</h4>
                    <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${p.desc}</p>
                </div>
            </div>
            ${renderVisualMockupForStep(p.pas)}
        </div>
    `).join('');

    const tourStudentId = (state.currentStudent && state.currentStudent.id) || 'convidat';
    const tourDraftKey = `rdr_tour_quiz_${tourStudentId}`;
    let savedTourAnswers = {};
    try {
        savedTourAnswers = JSON.parse(localStorage.getItem(tourDraftKey) || '{}') || {};
    } catch (e) {
        savedTourAnswers = {};
    }

    const quizHtml = quiz.map((q, qIdx) => {
        const savedOpt = savedTourAnswers[qIdx];
        return `
        <div class="p-5 rounded-2xl bg-slate-900/80 border border-slate-800" data-tour-q="${qIdx}">
            <h5 class="text-xs sm:text-sm font-bold text-white mb-3">
                <span class="text-amber-400 font-black mr-1">${qIdx + 1}.</span> ${q.pregunta}
            </h5>
            <div class="space-y-2">
                ${q.opcions.map((opt, oIdx) => {
                    const isChecked = savedOpt !== undefined && parseInt(savedOpt, 10) === oIdx;
                    return `
                    <label data-tour-opt-label="${qIdx}_${oIdx}" class="tour-opt-label flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition select-none ${isChecked ? 'bg-blue-950/60 border-blue-500 ring-1 ring-blue-500/40' : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/60'}">
                        <input type="radio" name="tour_quiz_${qIdx}" value="${oIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 text-blue-500 bg-slate-900 border-slate-700">
                        <span class="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">${opt.text}</span>
                    </label>
                `;
                }).join('')}
            </div>
            <div class="tour-q-feedback hidden mt-2.5 p-2.5 rounded-xl text-xs font-semibold"></div>
        </div>
    `;
    }).join('');

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard-tour" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm">
                        🏆 +${currentRepte.punts || 25} XP
                    </span>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Completat
                        </span>
                    ` : ''}
                </div>
            </div>

            <div class="bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/70 border border-blue-500/40 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl">
                <div class="flex items-center gap-3 text-xs font-black text-blue-400 uppercase tracking-widest mb-2">
                    <span>${currentBloc.icon}</span> ${currentBloc.titol} • Repte Inicial
                </div>
                <h2 class="text-xl sm:text-3xl font-black text-white mb-2 leading-tight">
                    ${currentRepte.titol}
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <div class="space-y-6 mb-8">
                <h3 class="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <span>🗺️</span> Les ${passos.length} Estacions Clau de la Nova Plataforma:
                </h3>
                ${passosHtml}
            </div>

            <div class="rounded-3xl bg-slate-900/90 border border-blue-500/40 p-6 sm:p-7 shadow-xl mb-8">
                <div class="flex items-center gap-2.5 mb-2">
                    <span class="text-2xl">⚡</span>
                    <h3 class="text-base sm:text-lg font-black text-white">Comprovació Ràpida del Tour</h3>
                </div>
                <p class="text-xs text-blue-300 font-medium mb-5">
                    Respon correctament a les preguntes per a finalitzar el teu bateig digital i guanyar els teus primers <strong>+${currentRepte.punts || 25} XP</strong>!
                </p>
                <div class="space-y-4 mb-5">
                    ${quizHtml}
                </div>
                <div id="tour-submit-summary" class="hidden mb-4 p-3.5 rounded-xl text-xs font-bold"></div>
                <button type="button" id="btn-submit-tour" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition cursor-pointer">
                    Verificar i Guanyar +${currentRepte.punts || 25} XP ➔
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard-tour')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    // Inicialitzar la Mini Activitat Interactiva de Relacionar de la Barra Superior
    function initMatchActivity() {
        const colItems = document.getElementById('match-col-items');
        const colDefs = document.getElementById('match-col-defs');
        const counterEl = document.getElementById('match-counter');
        const successBanner = document.getElementById('match-success-banner');
        if (!colItems || !colDefs) return;

        const MATCH_DATA = [
            { id: 'logo', text: '⚡ Logotip / Inici', def: 'Tornar al Tauler principal en 1 sol clic' },
            { id: 'missio', text: '🗺️ Reptes', def: 'Accedir al mapa del curs i als 5 Blocs de treball' },
            { id: 'meca', text: '⌨️ Gimnàs', def: 'Espai de teclat per a practicar (en acabar la faena)' },
            { id: 'ranquing', text: '🏆 Rànquing', def: 'Consultar les posicions i punts XP de tota la classe' },
            { id: 'vitrina', text: '🏅 Vitrina', def: 'Àlbum amb les 60 medalles i trofeus col·leccionables' },
            { id: 'nivell', text: '👑 Emblema N1-N12', def: 'Mostra el teu rang i veterania d\'experiència actual' },
            { id: 'destacada', text: '⭐ Insígnia Destacada', def: 'La medalla pública que tries lluir davant de tothom' },
            { id: 'tenda', text: '🪙 Tenda', def: 'Consultar CiberCoins i recompenses d\'aula' },
            { id: 'alies', text: '🔒 Àlies i Grup', def: 'La teua identitat protegida (mai el teu nom real)' }
        ];

        let selectedItemId = null;
        let matchedIds = [];

        // Generar columna elements
        colItems.innerHTML = MATCH_DATA.map(item => `
            <button type="button" data-match-item="${item.id}" class="btn-match-item w-full p-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-left text-xs font-bold text-white transition flex items-center justify-between cursor-pointer">
                <span>${item.text}</span>
                <span class="text-xs text-slate-500 font-normal">➔</span>
            </button>
        `).join('');

        // Definicions barrejades
        const shuffledDefs = [...MATCH_DATA].sort(() => Math.random() - 0.5);
        colDefs.innerHTML = shuffledDefs.map(def => `
            <button type="button" data-match-def="${def.id}" class="btn-match-def w-full p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-left text-xs font-medium text-slate-200 transition cursor-pointer">
                ${def.def}
            </button>
        `).join('');

        const updateCounter = () => {
            if (counterEl) {
                counterEl.textContent = `${matchedIds.length} / ${MATCH_DATA.length} Parelles`;
                if (matchedIds.length === MATCH_DATA.length) {
                    counterEl.className = 'text-xs font-black px-3 py-1 rounded-full bg-emerald-600 text-white shadow-md';
                    if (successBanner) successBanner.classList.remove('hidden');
                    sound.playBadge();
                }
            }
        };

        const itemButtons = colItems.querySelectorAll('.btn-match-item');
        const defButtons = colDefs.querySelectorAll('.btn-match-def');

        itemButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-match-item');
                if (matchedIds.includes(id)) return;

                selectedItemId = id;
                sound.playClick();

                itemButtons.forEach(b => {
                    if (!matchedIds.includes(b.getAttribute('data-match-item'))) {
                        b.classList.remove('ring-2', 'ring-blue-400', 'bg-blue-950', 'border-blue-400');
                    }
                });

                btn.classList.add('ring-2', 'ring-blue-400', 'bg-blue-950', 'border-blue-400');
            });
        });

        defButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-match-def');
                if (matchedIds.includes(id)) return;

                if (!selectedItemId) {
                    sound.playError();
                    btn.classList.add('animate-shake');
                    setTimeout(() => btn.classList.remove('animate-shake'), 400);
                    return;
                }

                if (selectedItemId === id) {
                    // Acert!
                    sound.playSuccess();
                    matchedIds.push(id);

                    const matchedItemBtn = colItems.querySelector(`[data-match-item="${id}"]`);
                    if (matchedItemBtn) {
                        matchedItemBtn.className = 'btn-match-item w-full p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-xs font-black pointer-events-none flex items-center justify-between shadow-sm';
                        matchedItemBtn.innerHTML = `<span>${matchedItemBtn.querySelector('span')?.textContent || ''}</span> <span>✓</span>`;
                    }

                    btn.className = 'btn-match-def w-full p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-xs font-bold pointer-events-none shadow-sm';
                    btn.innerHTML = `✓ ${btn.textContent}`;

                    selectedItemId = null;
                    updateCounter();
                } else {
                    // Fallada
                    sound.playError();
                    btn.classList.add('bg-rose-950/80', 'border-rose-600', 'text-rose-200');
                    setTimeout(() => {
                        btn.classList.remove('bg-rose-950/80', 'border-rose-600', 'text-rose-200');
                    }, 600);
                }
            });
        });
    }

    initMatchActivity();

    // Guardar respostes del Tour immediatament per a evitar que qualsevol sincronització en segon pla les esborre
    document.querySelectorAll('input[name^="tour_quiz_"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const qIdx = parseInt(radio.name.replace('tour_quiz_', ''), 10);
            const oIdx = parseInt(radio.value, 10);
            if (isNaN(qIdx) || isNaN(oIdx)) return;
            savedTourAnswers[qIdx] = oIdx;
            try {
                localStorage.setItem(tourDraftKey, JSON.stringify(savedTourAnswers));
            } catch (e) {}

            // Ressaltar visualment l'opció triada
            const qBox = document.querySelector(`[data-tour-q="${qIdx}"]`);
            if (qBox) {
                qBox.querySelectorAll('.tour-opt-label').forEach(lbl => {
                    lbl.classList.remove('bg-blue-950/60', 'border-blue-500', 'ring-1', 'ring-blue-500/40');
                    lbl.classList.add('bg-slate-800/80', 'border-slate-700/60');
                });
                const activeLbl = qBox.querySelector(`[data-tour-opt-label="${qIdx}_${oIdx}"]`);
                if (activeLbl) {
                    activeLbl.classList.remove('bg-slate-800/80', 'border-slate-700/60');
                    activeLbl.classList.add('bg-blue-950/60', 'border-blue-500', 'ring-1', 'ring-blue-500/40');
                }
                const fb = qBox.querySelector('.tour-q-feedback');
                if (fb) fb.classList.add('hidden');
            }
            const summaryEl = document.getElementById('tour-submit-summary');
            if (summaryEl) summaryEl.classList.add('hidden');
        });
    });

    document.getElementById('btn-submit-tour')?.addEventListener('click', () => {
        let allCorrect = true;
        let unansweredCount = 0;
        let correctCount = 0;
        let firstProblemEl = null;

        quiz.forEach((q, qIdx) => {
            const qBox = document.querySelector(`[data-tour-q="${qIdx}"]`);
            const selected = document.querySelector(`input[name="tour_quiz_${qIdx}"]:checked`);
            let optIdx = selected ? parseInt(selected.value, 10) : NaN;
            if (isNaN(optIdx) && savedTourAnswers[qIdx] !== undefined) {
                optIdx = parseInt(savedTourAnswers[qIdx], 10);
            }
            const fb = qBox ? qBox.querySelector('.tour-q-feedback') : null;

            if (isNaN(optIdx)) {
                unansweredCount++;
                if (!firstProblemEl) firstProblemEl = qBox;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-700/60 text-rose-300';
                    fb.textContent = '⚠️ Cal seleccionar una resposta!';
                    fb.classList.remove('hidden');
                }
                return;
            }
            const opt = q.opcions[optIdx];
            if (opt && opt.correcta) {
                correctCount++;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-700/60 text-emerald-300';
                    fb.textContent = `✓ Correcte! ${opt.explicacio || ''}`;
                    fb.classList.remove('hidden');
                }
            } else {
                allCorrect = false;
                if (!firstProblemEl) firstProblemEl = qBox;
                if (fb) {
                    fb.className = 'tour-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 border border-amber-700/60 text-amber-300';
                    fb.textContent = `✖ Revisa-ho: ${opt ? opt.explicacio : ''}`;
                    fb.classList.remove('hidden');
                }
            }
        });

        const summaryEl = document.getElementById('tour-submit-summary');

        if (unansweredCount > 0) {
            sound.playError();
            if (summaryEl) {
                summaryEl.className = 'mb-4 p-3.5 rounded-xl text-xs font-bold bg-rose-950/70 border border-rose-600/70 text-rose-200';
                summaryEl.textContent = `⚠️ Et falten ${unansweredCount} ${unansweredCount === 1 ? 'pregunta' : 'preguntes'} per respondre. Revisa les marcades en roig!`;
                summaryEl.classList.remove('hidden');
            }
            if (firstProblemEl) firstProblemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        if (allCorrect) {
            try { localStorage.removeItem(tourDraftKey); } catch (e) {}
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, currentRepte.punts || 25, { nota: 10, encerts: quiz.length, total: quiz.length });
            const isEscapeOpen = state.isRepteUnlocked('B1_FINAL');

            const container = document.getElementById('modal-container');
            if (container) {
                container.innerHTML = `
                    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                        <div class="bg-slate-900 border border-blue-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
                                🚀
                            </div>
                            <h3 class="text-xl font-black text-white">Tour Superat amb Èxit!</h3>
                            <div class="my-3 p-3 rounded-2xl bg-blue-950/60 border border-blue-800">
                                <span class="text-xs text-blue-300 block mb-0.5">Has guanyat:</span>
                                <span class="text-2xl font-black text-amber-400">+${currentRepte.punts || 25} XP</span>
                            </div>
                            <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                                ${isEscapeOpen
                                    ? 'Ja coneixes a la perfecció totes les eines de la plataforma. Ara estàs a punt per a l\'Escape Room!'
                                    : 'Ja coneixes a la perfecció totes les eines de la plataforma. Torna al Tauler per a consultar les teues medalles i el progrés!'}
                            </p>
                            <div class="space-y-2">
                                ${isEscapeOpen ? `
                                    <button id="btn-modal-to-escape" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                                        🚀 Anar a l'Escape Room (+50 XP) ➔
                                    </button>
                                ` : ''}
                                <button id="btn-modal-to-dashboard" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2.5 rounded-xl transition">
                                    Tornar al Tauler
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                document.getElementById('btn-modal-to-escape')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('repte', 'B1_FINAL');
                });
                document.getElementById('btn-modal-to-dashboard')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('dashboard');
                });
            }
        } else {
            sound.playError();
            if (summaryEl) {
                summaryEl.className = 'mb-4 p-3.5 rounded-xl text-xs font-bold bg-amber-950/70 border border-amber-600/70 text-amber-200';
                summaryEl.textContent = `⚠️ Has encertat ${correctCount} de ${quiz.length} preguntes. Revisa les marcades en groc i torna a polsar el botó!`;
                summaryEl.classList.remove('hidden');
            }
            if (firstProblemEl) firstProblemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

// =========================================================================
// RENDERITZADOR D'ESCAPE ROOM DIGITAL (B1_FINAL)
// =========================================================================
function renderEscapeRoom(main, currentBloc, currentRepte) {
    const student = state.currentStudent;
    const studentId = student ? student.id : 'convidat';
    const progress = student && state.progress[student.id] && state.progress[student.id][currentRepte.id];
    const isCompleted = progress && progress.completat;

    const maxPhaseKey = `rdr_escape_max_${studentId}`;
    let maxPhase = isCompleted ? 4 : parseInt(localStorage.getItem(maxPhaseKey) || '1', 10);
    const activePhaseKey = `rdr_escape_active_${studentId}`;
    let activePhase = parseInt(localStorage.getItem(activePhaseKey) || maxPhase.toString(), 10);
    if (activePhase > maxPhase) activePhase = maxPhase;

    // Fases de l'escape room
    const fases = currentRepte.fases || [];
    const f1Data = fases[0] || {};
    const f2Data = fases[1] || {};
    const f3Data = fases[2] || {};
    const f4Data = fases[3] || {};

    // Sopa de Lletres (Fase 1)
    const sopaKey = `rdr_escape_sopa_${studentId}`;
    let foundWords = [];
    try { foundWords = JSON.parse(localStorage.getItem(sopaKey) || '[]'); } catch(e) {}

    const WORD_COORDS = {
        'NETIQUETA': [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]],
        'OUTLOOK':   [[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],
        'AVATAR':    [[2,2],[2,3],[2,4],[2,5],[2,6],[2,7]],
        'AULES':     [[4,3],[4,4],[4,5],[4,6],[4,7]],
        'ALIES':     [[6,3],[6,4],[6,5],[6,6],[6,7]],
        'ONEDRIVE':  [[8,1],[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8]]
    };

    // Construcció de pestanyes de fases
    const phaseTabs = [
        { num: 1, titol: 'Sopa de Lletres', icon: '🧩' },
        { num: 2, titol: 'OneDrive & Word', icon: '📁' },
        { num: 3, titol: 'Classificador', icon: '⚡' },
        { num: 4, titol: 'Test Final', icon: '🎯' }
    ];

    const phaseTabsHtml = phaseTabs.map(pt => {
        const isUnlocked = pt.num <= maxPhase;
        const isActive = pt.num === activePhase;
        const isDone = pt.num < maxPhase || (pt.num === 4 && isCompleted);

        let style = 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-60 cursor-not-allowed';
        if (isActive) {
            style = 'bg-amber-500/20 border-amber-500/80 text-amber-300 font-black shadow-lg shadow-amber-950/40 ring-1 ring-amber-400';
        } else if (isDone) {
            style = 'bg-emerald-950/40 border-emerald-600/50 text-emerald-300 font-bold hover:bg-emerald-900/40 cursor-pointer';
        } else if (isUnlocked) {
            style = 'bg-slate-800/80 border-slate-700 text-slate-300 font-bold hover:bg-slate-700 cursor-pointer';
        }

        return `
            <button data-phase-target="${pt.num}" class="btn-escape-phase-tab flex-1 py-3 px-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1 min-w-[120px] ${style}" ${isUnlocked ? '' : 'disabled'}>
                <div class="flex items-center gap-1.5 text-xs">
                    <span>${pt.icon}</span>
                    <span class="uppercase tracking-wider">Fase ${pt.num}</span>
                    ${isDone ? '<span class="text-emerald-400 text-[10px]">✓</span>' : (!isUnlocked ? '<span class="text-[10px]">🔒</span>' : '')}
                </div>
                <span class="text-[11px] truncate max-w-full">${pt.titol}</span>
            </button>
        `;
    }).join('');

    // RENDER DE CADA FASE
    let phaseContentHtml = '';

    // --- FASE 1: SOPA DE LLETRES ---
    if (activePhase === 1) {
        const grid = f1Data.graella || [];
        const isCellInFoundWord = (r, c) => {
            for (const w of foundWords) {
                const coords = WORD_COORDS[w];
                if (coords && coords.some(([cr, cc]) => cr === r && cc === c)) return true;
            }
            return false;
        };

        const gridCellsHtml = grid.map((row, r) => 
            row.map((letter, c) => {
                const inFound = isCellInFoundWord(r, c);
                return `
                    <button data-sopa-r="${r}" data-sopa-c="${c}" data-letter="${letter}" class="btn-sopa-cell w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm font-black rounded-xl border flex items-center justify-center transition-all select-none ${inFound ? 'bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/30' : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-blue-500/60'}">
                        ${letter}
                    </button>
                `;
            }).join('')
        ).join('');

        const pistesHtml = (f1Data.paraules || []).map(p => {
            const found = foundWords.includes(p.paraula);
            return `
                <div class="p-3.5 rounded-xl border transition ${found ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-200' : 'bg-slate-900/80 border-slate-800 text-slate-300'}">
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="text-xs font-black ${found ? 'line-through text-emerald-400' : 'text-amber-400'}">
                            ${found ? '✓ ' + p.paraula : '❓ ??? (' + p.paraula.length + ' lletres)'}
                        </span>
                        ${found ? '<span class="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-900/80 border border-emerald-500/50 text-emerald-300">Desxifrada</span>' : '<span class="text-[10px] font-bold text-slate-500">Pendent</span>'}
                    </div>
                    <p class="text-xs text-slate-300 leading-relaxed">${p.pista}</p>
                </div>
            `;
        }).join('');

        const allF1Done = foundWords.length >= 6;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-amber-500/40 shadow-xl">
                <div class="flex items-center justify-between gap-3 mb-3 border-b border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">🧩</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f1Data.titol}</h3>
                            <p class="text-xs text-slate-400">Troba les paraules a la sopa fent clic a la primera lletra i després a l'última lletra (en horitzontal o vertical).</p>
                        </div>
                    </div>
                    <span id="sopa-counter" class="text-xs font-black px-3 py-1.5 rounded-xl ${allF1Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-amber-400'}">
                        ${foundWords.length} / 6 trobades
                    </span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4">
                    <!-- Graella interactiva -->
                    <div class="lg:col-span-7 flex flex-col items-center">
                        <div id="sopa-grid" class="grid grid-cols-10 gap-1 sm:gap-1.5 p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner max-w-full overflow-x-auto">
                            ${gridCellsHtml}
                        </div>
                        <div id="sopa-status" class="mt-3 text-xs font-semibold text-slate-400 text-center min-h-[20px]">
                            ${allF1Done ? '🎉 Totes les paraules trobades! Pots continuar a la Fase 2.' : 'Clica a la primera lletra i després a l\'última lletra d\'una paraula.'}
                        </div>
                    </div>

                    <!-- Definicions / Pistes -->
                    <div class="lg:col-span-5 space-y-2.5">
                        <span class="text-xs font-black uppercase tracking-wider text-slate-400 block mb-1">📖 Definicions a Desxifrar:</span>
                        ${pistesHtml}
                    </div>
                </div>

                ${allF1Done ? `
                    <div class="mt-8 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 1 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Has trobat tots els conceptes clau del Bloc 1. El cadenat de la Fase 2 s'ha obert.</p>
                            </div>
                        </div>
                        <button id="btn-next-phase-1" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition">
                            Avançar a la Fase 2 (OneDrive i Word) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 2: ONEDRIVE I WORD ---
    else if (activePhase === 2) {
        // Estat arbre
        const treeKey = `rdr_escape_tree_${studentId}`;
        let currentTree = [];
        try { currentTree = JSON.parse(localStorage.getItem(treeKey) || '[]'); } catch(e) {}
        const isTreeDone = currentTree.length === 4 && JSON.stringify(currentTree) === JSON.stringify(['arrel', 'curs', 'materia', 'fitxer']);

        const treeElements = f2Data.arbreCarpetes?.elementsMesclats || [];
        const treeButtonsHtml = treeElements.map(el => {
            const isPicked = currentTree.includes(el.id);
            return `
                <button data-tree-id="${el.id}" class="btn-tree-pick p-3 rounded-xl border text-xs sm:text-sm font-bold transition flex items-center justify-between gap-2 ${isPicked ? 'bg-slate-900 border-slate-800 text-slate-500 opacity-40 cursor-not-allowed' : 'bg-slate-800/90 hover:bg-slate-700 border-slate-700 text-slate-200 cursor-pointer shadow-sm'}" ${isPicked ? 'disabled' : ''}>
                    <span>${el.text}</span>
                    <span class="text-xs opacity-60">➕</span>
                </button>
            `;
        }).join('');

        const treeSlotsHtml = currentTree.map((id, idx) => {
            const found = treeElements.find(e => e.id === id);
            return `
                <div class="flex items-center gap-2 p-2.5 rounded-xl bg-blue-950/60 border border-blue-500/50 text-xs sm:text-sm font-bold text-blue-200">
                    <span class="w-6 h-6 rounded-lg bg-blue-600/40 text-blue-300 flex items-center justify-center text-xs shrink-0">${idx + 1}</span>
                    <span class="truncate">${found ? found.text : id}</span>
                </div>
            `;
        }).join('');

        // Estat menús de word
        const menusKey = `rdr_escape_menus_${studentId}`;
        let currentMenus = {};
        try { currentMenus = JSON.parse(localStorage.getItem(menusKey) || '{}'); } catch(e) {}

        const menusList = f2Data.menusWord?.preguntes || [];
        let menusCorrectCount = 0;
        const menusHtml = menusList.map((m, mIdx) => {
            const chosen = currentMenus[mIdx];
            const isCorrect = chosen !== undefined && chosen === m.correcta;
            if (isCorrect) menusCorrectCount++;

            return `
                <div class="p-3.5 rounded-2xl bg-slate-900/80 border ${isCorrect ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800'}">
                    <p class="text-xs sm:text-sm font-bold text-slate-200 mb-2.5">${m.accio}</p>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        ${m.opcions.map((opt, oIdx) => {
                            const isSelected = chosen === oIdx;
                            let btnStyle = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300';
                            if (isSelected) {
                                btnStyle = oIdx === m.correcta ? 'bg-emerald-600 border-emerald-400 text-white font-black' : 'bg-rose-900 border-rose-600 text-rose-200 font-black';
                            }
                            return `
                                <button data-menu-q="${mIdx}" data-menu-opt="${oIdx}" class="btn-menu-choice py-2 px-3 rounded-xl border text-xs font-semibold transition ${btnStyle}">
                                    ${opt}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
        const isMenusDone = menusCorrectCount === menusList.length;

        // Dreceres de teclat (Estació 3: Emparellar interactiu)
        const dreceresKey = `rdr_escape_dreceres_${studentId}`;
        let currentDreceres = {};
        try { currentDreceres = JSON.parse(localStorage.getItem(dreceresKey) || '{}'); } catch(e) {}

        const dreceresList = f2Data.dreceresTeclat?.parelles || [];
        const shuffledFuncs = [
            { funcio: 'Desfer l\'última acció si m\'equivoque', drecera: 'Ctrl + Z' },
            { funcio: 'Apegar / Pegar allò que hem copiat', drecera: 'Ctrl + V' },
            { funcio: 'Tallar (llevar d\'un lloc per a moure\'l a un altre)', drecera: 'Ctrl + X' },
            { funcio: 'Copiar el text o imatge seleccionat', drecera: 'Ctrl + C' }
        ];

        let dreceresCorrectCount = 0;
        dreceresList.forEach(p => {
            if (currentDreceres[p.drecera] === p.funcio) {
                dreceresCorrectCount++;
            }
        });
        const isDreceresDone = dreceresCorrectCount === dreceresList.length;

        const dreceresKeysHtml = dreceresList.map(p => {
            const isMatched = currentDreceres[p.drecera] === p.funcio;
            if (isMatched) {
                return `
                    <div class="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/80 text-emerald-200 text-xs font-bold flex items-center justify-between shadow-sm">
                        <span class="flex items-center gap-2">
                            <kbd class="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-emerald-500/70 text-emerald-300 font-mono text-xs font-black shadow-inner">${p.drecera}</kbd>
                            <span class="text-[11px] text-emerald-300/90 font-medium">Emparellada</span>
                        </span>
                        <span class="text-emerald-400 font-black text-sm">✓</span>
                    </div>
                `;
            } else {
                return `
                    <button type="button" data-drecera-key="${p.drecera}" class="btn-drecera-key w-full p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-left transition flex items-center justify-between cursor-pointer group">
                        <kbd class="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-amber-300 font-mono text-xs font-black shadow-sm group-hover:bg-slate-700">${p.drecera}</kbd>
                        <span class="text-[11px] text-slate-400 font-bold group-hover:text-amber-300 transition flex items-center gap-1">
                            <span class="drecera-status-text">Tria funció</span>
                            <span>➔</span>
                        </span>
                    </button>
                `;
            }
        }).join('');

        const dreceresFuncsHtml = shuffledFuncs.map(f => {
            const isMatched = currentDreceres[f.drecera] === f.funcio;
            if (isMatched) {
                return `
                    <div class="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/80 text-emerald-200 text-xs font-bold flex items-center justify-between shadow-sm">
                        <span class="text-xs text-emerald-200">${f.funcio}</span>
                        <span class="text-emerald-400 font-black text-sm ml-2 shrink-0">✓</span>
                    </div>
                `;
            } else {
                return `
                    <button type="button" data-drecera-func="${f.funcio}" data-expected-key="${f.drecera}" class="btn-drecera-func w-full p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-left text-xs font-semibold text-slate-200 transition cursor-pointer hover:bg-slate-800">
                        ${f.funcio}
                    </button>
                `;
            }
        }).join('');

        const dreceresHtml = `
            <div class="space-y-3">
                <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-amber-300/90 font-medium flex items-center gap-2">
                    <span>💡</span>
                    <span>Clica primer sobre una drecera (a l'esquerra) i després sobre la seua funció corresponent (a la dreta):</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div class="space-y-2">
                        <div class="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1">Combinació de Tecles</div>
                        ${dreceresKeysHtml}
                    </div>
                    <div class="space-y-2">
                        <div class="text-[10px] font-black uppercase tracking-wider text-slate-400 px-1">Funció / Acció de Word</div>
                        ${dreceresFuncsHtml}
                    </div>
                </div>
                ${isDreceresDone ? `
                    <div class="mt-2 p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 text-xs font-bold flex items-center justify-between">
                        <span>🎉 Totes les 4 dreceres de teclat emparellades correctament!</span>
                        <button type="button" id="btn-reset-dreceres" class="text-[10px] text-emerald-400 hover:text-white underline cursor-pointer">Reiniciar</button>
                    </div>
                ` : (dreceresCorrectCount > 0 ? `
                    <div class="flex justify-end">
                        <button type="button" id="btn-reset-dreceres" class="text-[11px] text-slate-400 hover:text-amber-300 underline cursor-pointer">Reiniciar dreceres</button>
                    </div>
                ` : '')}
            </div>
        `;

        // Noms de fitxers
        const bonesKey = `rdr_escape_bones_${studentId}`;
        let currentBones = localStorage.getItem(bonesKey);
        const isBonesDone = currentBones === '0'; // 0 és la correcta
        const bonesData = f2Data.bonesPractiques || {};
        const bonesHtml = (bonesData.opcions || []).map((opt, oIdx) => {
            const isSelected = currentBones === oIdx.toString();
            let style = 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300';
            if (isSelected) {
                style = opt.correcta ? 'bg-emerald-600 border-emerald-400 text-white font-black' : 'bg-rose-900 border-rose-600 text-rose-200 font-black';
            }
            return `
                <button data-bones-idx="${oIdx}" class="btn-bones-choice w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition ${style}">
                    ${opt.text}
                </button>
            `;
        }).join('');

        const allF2Done = isTreeDone && isMenusDone && isDreceresDone && isBonesDone;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-blue-500/40 shadow-xl space-y-7">
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">📁</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f2Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f2Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl ${allF2Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-blue-300'}">
                        ${[isTreeDone, isMenusDone, isDreceresDone, isBonesDone].filter(Boolean).length} / 4 estacions
                    </span>
                </div>

                <!-- 1. Arbre de carpetes -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${f2Data.arbreCarpetes?.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${f2Data.arbreCarpetes?.instruccions}</p>
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        ${treeButtonsHtml}
                    </div>

                    <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 min-h-[60px]">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">Ruta seleccionada (${currentTree.length} / 4):</span>
                            ${currentTree.length > 0 ? `<button id="btn-tree-reset" class="text-[11px] font-bold text-amber-400 hover:text-amber-200 transition">🔄 Reiniciar</button>` : ''}
                        </div>
                        <div class="space-y-1.5">
                            ${currentTree.length > 0 ? treeSlotsHtml : '<span class="text-xs text-slate-500 italic">Clica sobre les targetes de dalt per a col·locar-les en ordre...</span>'}
                        </div>
                        ${isTreeDone ? '<div class="mt-2.5 text-xs font-bold text-emerald-400">✓ Excel·lent! Jerarquia de OneDrive correcta.</div>' : (currentTree.length === 4 ? '<div class="mt-2.5 text-xs font-bold text-rose-400">❌ Ordre incorrecte. Clica a «Reiniciar» per a tornar-ho a provar!</div>' : '')}
                    </div>
                </div>

                <!-- 2. Menús de Word -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${f2Data.menusWord?.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${f2Data.menusWord?.instruccions}</p>
                    <div class="space-y-3">
                        ${menusHtml}
                    </div>
                </div>

                <!-- 3. Dreceres de Teclat -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <div>
                            <h4 class="text-sm font-black text-white">${f2Data.dreceresTeclat?.titol}</h4>
                            <p class="text-xs text-slate-400">${f2Data.dreceresTeclat?.instruccions}</p>
                        </div>
                        <span class="text-xs font-black px-2.5 py-1 rounded-full ${isDreceresDone ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-amber-400 border border-slate-700'}">
                            ${dreceresCorrectCount} / 4 Parelles
                        </span>
                    </div>
                    ${dreceresHtml}
                </div>

                <!-- 4. Bones pràctiques -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <h4 class="text-sm font-black text-white mb-1.5">${bonesData.titol}</h4>
                    <p class="text-xs text-slate-400 mb-3.5">${bonesData.pregunta}</p>
                    <div class="space-y-2">
                        ${bonesHtml}
                    </div>
                </div>

                ${allF2Done ? `
                    <div class="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 2 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Domines OneDrive i Word a la perfecció. S'ha desbloquejat el Gran Classificador del Bloc 2.</p>
                            </div>
                        </div>
                        <button id="btn-next-phase-2" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition">
                            Avançar a la Fase 3 (El Gran Classificador) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 3: EL GRAN CLASSIFICADOR ---
    else if (activePhase === 3) {
        // 1. HW vs SW
        const hwKey = `rdr_escape_hw_${studentId}`;
        let currentHw = {};
        try { currentHw = JSON.parse(localStorage.getItem(hwKey) || '{}'); } catch(e) {}
        const hwList = f3Data.classificadorHW_SW?.elements || [];
        let hwCorrectCount = 0;

        const hwHtml = hwList.map((item, idx) => {
            const chosen = currentHw[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) hwCorrectCount++;

            return `
                <div class="p-3 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60' : 'border-slate-800'} flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-200">${item.nom}</span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-hw-idx="${idx}" data-hw-val="Hardware (Físic)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Hardware (Físic)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            🖥️ HW
                        </button>
                        <button type="button" data-hw-idx="${idx}" data-hw-val="Software (Programes)" class="btn-hw-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Software (Programes)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            💾 SW
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // 2. SSOO vs Apps
        const ssooKey = `rdr_escape_ssoo_${studentId}`;
        let currentSsoo = {};
        try { currentSsoo = JSON.parse(localStorage.getItem(ssooKey) || '{}'); } catch(e) {}
        const ssooList = f3Data.classificadorSSOO_Apps?.elements || [];
        let ssooCorrectCount = 0;

        const ssooHtml = ssooList.map((item, idx) => {
            const chosen = currentSsoo[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) ssooCorrectCount++;

            return `
                <div class="p-3 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60' : 'border-slate-800'} flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-200">${item.nom}</span>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-ssoo-idx="${idx}" data-ssoo-val="Sistema Operatiu (SSOO)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Sistema Operatiu (SSOO)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            ⚙️ SSOO
                        </button>
                        <button type="button" data-ssoo-idx="${idx}" data-ssoo-val="Aplicació (App)" class="btn-ssoo-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Aplicació (App)' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📱 App
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // 3. Perifèrics: Entrada, Eixida i Mixtes
        const periKey = `rdr_escape_peri_${studentId}`;
        let currentPeri = {};
        try { currentPeri = JSON.parse(localStorage.getItem(periKey) || '{}'); } catch(e) {}
        const periList = f3Data.classificadorPeriferics?.elements || [];
        let periCorrectCount = 0;

        const periHtml = periList.map((item, idx) => {
            const chosen = currentPeri[idx];
            const isCorrect = chosen === item.cat;
            if (isCorrect) periCorrectCount++;

            return `
                <div class="p-3.5 rounded-xl bg-slate-900 border ${isCorrect ? 'border-emerald-500/60 bg-emerald-950/20' : 'border-slate-800'} flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                        <span class="text-xs font-bold text-slate-200 block">${item.nom}</span>
                        ${item.desc ? `<span class="text-[10px] text-slate-400">${item.desc}</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Entrada" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Entrada' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📥 Entrada
                        </button>
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Eixida" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Eixida' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            📤 Eixida
                        </button>
                        <button type="button" data-peri-idx="${idx}" data-peri-val="Mixtes" class="btn-peri-opt text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${chosen === 'Mixtes' ? (isCorrect ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-rose-900 border-rose-600 text-rose-200') : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                            🔄 Mixt
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const totalF3Items = hwList.length + ssooList.length + periList.length;
        const totalF3Correct = hwCorrectCount + ssooCorrectCount + periCorrectCount;
        const allF3Done = hwCorrectCount === hwList.length && ssooCorrectCount === ssooList.length && periCorrectCount === periList.length;

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-indigo-500/40 shadow-xl space-y-7">
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">⚡</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f3Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f3Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl ${allF3Done ? 'bg-emerald-950 border border-emerald-600 text-emerald-300' : 'bg-slate-800 border border-slate-700 text-indigo-300'}">
                        ${totalF3Correct} / ${totalF3Items} encertats
                    </span>
                </div>

                <!-- 1. HW vs SW -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorHW_SW?.titol}</h4>
                        <span class="text-xs font-bold text-cyan-400">${hwCorrectCount} / ${hwList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${hwHtml}
                    </div>
                </div>

                <!-- 2. SSOO vs Apps -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorSSOO_Apps?.titol}</h4>
                        <span class="text-xs font-bold text-indigo-400">${ssooCorrectCount} / ${ssooList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${ssooHtml}
                    </div>
                </div>

                <!-- 3. Perifèrics: Entrada, Eixida i Mixtes -->
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <h4 class="text-sm font-black text-white">${f3Data.classificadorPeriferics?.titol || '3. Perifèrics'}</h4>
                        <span class="text-xs font-bold text-amber-400">${periCorrectCount} / ${periList.length}</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        ${periHtml}
                    </div>
                </div>

                ${allF3Done ? `
                    <div class="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-950/30 border border-emerald-600/40 p-4 rounded-2xl">
                        <div class="flex items-center gap-3">
                            <span class="text-3xl">🔓</span>
                            <div>
                                <h4 class="text-sm font-black text-emerald-300">Fase 3 Superada amb Èxit!</h4>
                                <p class="text-xs text-slate-300">Classificació 100% impecable. Ja pots accedir al Test de Mestria Final per a guanyar els teus +50 XP!</p>
                            </div>
                        </div>
                        <button type="button" id="btn-next-phase-3" class="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg transition cursor-pointer">
                            Avançar a la Fase 4 (Test Final +50 XP) ➔
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }

    // --- FASE 4: TEST FINAL DE 10 PREGUNTES ---
    else if (activePhase === 4) {
        const quizKey = `rdr_escape_quiz_${studentId}`;
        let currentQuiz = {};
        try { currentQuiz = JSON.parse(localStorage.getItem(quizKey) || '{}'); } catch(e) {}
        const preguntes = f4Data.preguntes || [];

        const questionsHtml = preguntes.map((q, qIdx) => {
            const chosen = currentQuiz[qIdx];
            return `
                <div class="p-5 rounded-2xl bg-slate-950 border border-slate-800" data-final-q="${qIdx}">
                    <h5 class="text-xs sm:text-sm font-bold text-white mb-3">
                        <span class="text-amber-400 font-black mr-1">${q.p}</span>
                    </h5>
                    <div class="space-y-2">
                        ${q.opcions.map((opt, oIdx) => {
                            const isChecked = chosen === oIdx;
                            return `
                                <label class="flex items-start gap-3 p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border ${isChecked ? 'border-amber-500/70 bg-amber-950/20' : 'border-slate-800'} cursor-pointer transition select-none">
                                    <input type="radio" name="escape_final_${qIdx}" value="${oIdx}" ${isChecked ? 'checked' : ''} class="mt-0.5 text-amber-500 bg-slate-900 border-slate-700">
                                    <span class="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">${opt.text}</span>
                                </label>
                            `;
                        }).join('')}
                    </div>
                    <div class="final-q-feedback hidden mt-2.5 p-2.5 rounded-xl text-xs font-semibold"></div>
                </div>
            `;
        }).join('');

        phaseContentHtml = `
            <div class="p-6 sm:p-7 rounded-3xl bg-slate-900/90 border border-amber-500/40 shadow-xl space-y-6">
                <div class="border-b border-slate-800 pb-3 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">🎯</span>
                        <div>
                            <h3 class="text-base sm:text-lg font-black text-white">${f4Data.titol}</h3>
                            <p class="text-xs text-slate-400">${f4Data.descripcio}</p>
                        </div>
                    </div>
                    <span class="text-xs font-black px-3 py-1.5 rounded-xl bg-amber-950 border border-amber-700 text-amber-300">
                        🏆 Recompensa: +50 XP
                    </span>
                </div>

                <div class="space-y-4">
                    ${questionsHtml}
                </div>

                <div class="pt-4 border-t border-slate-800">
                    <button id="btn-submit-escape-final" class="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-white font-black text-sm py-4 rounded-2xl shadow-xl shadow-amber-950/40 transition">
                        🏆 Finalitzar l'Escape Room i Reclamar els +50 XP ➔
                    </button>
                </div>
            </div>
        `;
    }

    // ESTRUCTURA PRINCIPAL DEL CONTENIDOR
    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button id="btn-back-dashboard-escape" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl shadow-sm">
                        🏆 +${currentRepte.punts || 50} XP
                    </span>
                    ${isCompleted ? `
                        <span class="text-xs font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ Superat
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Capçalera Hero -->
            <div class="bg-gradient-to-r from-amber-950/80 via-slate-900 to-orange-950/70 border border-amber-500/40 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center gap-3 text-xs font-black text-amber-400 uppercase tracking-widest mb-2">
                    <span>${currentBloc.icon}</span> ${currentBloc.titol} • Missió Especial de Repàs
                </div>
                <h2 class="text-xl sm:text-3xl font-black text-white mb-2 leading-tight">
                    ${currentRepte.titol}
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                    ${currentRepte.descripcio}
                </p>
            </div>

            <!-- Selector de Fases -->
            <div class="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                ${phaseTabsHtml}
            </div>

            <!-- Contingut de la Fase Activa -->
            <div id="escape-phase-content">
                ${phaseContentHtml}
            </div>
        </div>
    `;

    // ESDEVENIMENTS NAVEGACIÓ
    document.getElementById('btn-back-dashboard-escape')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.querySelectorAll('.btn-escape-phase-tab').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = parseInt(btn.getAttribute('data-phase-target'), 10);
            if (target && target <= maxPhase) {
                sound.playClick();
                localStorage.setItem(activePhaseKey, target.toString());
                renderEscapeRoom(main, currentBloc, currentRepte);
            }
        });
    });

    // ESDEVENIMENTS FASE 1: SOPA DE LLETRES
    if (activePhase === 1) {
        let selectedStart = null;
        const gridEl = document.getElementById('sopa-grid');
        const statusEl = document.getElementById('sopa-status');

        document.querySelectorAll('.btn-sopa-cell').forEach(btn => {
            btn.addEventListener('click', () => {
                const r = parseInt(btn.getAttribute('data-sopa-r'), 10);
                const c = parseInt(btn.getAttribute('data-sopa-c'), 10);
                sound.playClick();

                if (!selectedStart) {
                    selectedStart = { r, c };
                    btn.classList.add('ring-2', 'ring-cyan-400', 'bg-cyan-600', 'text-white');
                    if (statusEl) statusEl.textContent = `📍 Inici marcat a la fila ${r + 1}, columna ${c + 1}. Ara clica a la lletra final de la paraula!`;
                } else {
                    const start = selectedStart;
                    const end = { r, c };
                    selectedStart = null;

                    // Treure estil temporal
                    document.querySelectorAll('.btn-sopa-cell').forEach(b => b.classList.remove('ring-2', 'ring-cyan-400', 'bg-cyan-600'));

                    let letters = '';
                    let matchedCoords = [];

                    // Comprovar si és horitzontal
                    if (start.r === end.r) {
                        const minC = Math.min(start.c, end.c);
                        const maxC = Math.max(start.c, end.c);
                        for (let col = minC; col <= maxC; col++) {
                            letters += f1Data.graella[start.r][col];
                            matchedCoords.push([start.r, col]);
                        }
                    }
                    // Comprovar si és vertical
                    else if (start.c === end.c) {
                        const minR = Math.min(start.r, end.r);
                        const maxR = Math.max(start.r, end.r);
                        for (let row = minR; row <= maxR; row++) {
                            letters += f1Data.graella[row][start.c];
                            matchedCoords.push([row, start.c]);
                        }
                    }
                    // Comprovar si és diagonal
                    else if (Math.abs(start.r - end.r) === Math.abs(start.c - end.c)) {
                        const stepR = end.r > start.r ? 1 : -1;
                        const stepC = end.c > start.c ? 1 : -1;
                        let curR = start.r;
                        let curC = start.c;
                        while (true) {
                            letters += f1Data.graella[curR][curC];
                            matchedCoords.push([curR, curC]);
                            if (curR === end.r && curC === end.c) break;
                            curR += stepR;
                            curC += stepC;
                        }
                    }

                    const reversedLetters = letters.split('').reverse().join('');
                    const validWord = Object.keys(WORD_COORDS).find(w => letters.includes(w) || reversedLetters.includes(w));

                    if (validWord && !foundWords.includes(validWord)) {
                        foundWords.push(validWord);
                        localStorage.setItem(sopaKey, JSON.stringify(foundWords));
                        sound.playBadge();

                        if (foundWords.length >= 6) {
                            maxPhase = Math.max(maxPhase, 2);
                            localStorage.setItem(maxPhaseKey, maxPhase.toString());
                            sound.playLevelUp();
                        }
                        renderEscapeRoom(main, currentBloc, currentRepte);
                    } else if (validWord && foundWords.includes(validWord)) {
                        if (statusEl) statusEl.textContent = `ℹ️ La paraula ${validWord} ja l'havies trobada!`;
                    } else {
                        if (statusEl) statusEl.textContent = `❌ Cap paraula vàlida seleccionada («${letters}»). Torna-ho a provar!`;
                    }
                }
            });
        });

        document.getElementById('btn-next-phase-1')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 2);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '2');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 2: ONEDRIVE I WORD
    else if (activePhase === 2) {
        const treeKey = `rdr_escape_tree_${studentId}`;
        let currentTree = [];
        try { currentTree = JSON.parse(localStorage.getItem(treeKey) || '[]'); } catch(e) {}

        document.querySelectorAll('.btn-tree-pick').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-tree-id');
                if (!currentTree.includes(id) && currentTree.length < 4) {
                    currentTree.push(id);
                    localStorage.setItem(treeKey, JSON.stringify(currentTree));
                    sound.playClick();
                    renderEscapeRoom(main, currentBloc, currentRepte);
                }
            });
        });

        document.getElementById('btn-tree-reset')?.addEventListener('click', () => {
            sound.playClick();
            localStorage.removeItem(treeKey);
            renderEscapeRoom(main, currentBloc, currentRepte);
        });

        // Menús de word
        const menusKey = `rdr_escape_menus_${studentId}`;
        let currentMenus = {};
        try { currentMenus = JSON.parse(localStorage.getItem(menusKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-menu-choice').forEach(btn => {
            btn.addEventListener('click', () => {
                const qIdx = parseInt(btn.getAttribute('data-menu-q'), 10);
                const optIdx = parseInt(btn.getAttribute('data-menu-opt'), 10);
                currentMenus[qIdx] = optIdx;
                localStorage.setItem(menusKey, JSON.stringify(currentMenus));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        // Dreceres
        const dreceresKey = `rdr_escape_dreceres_${studentId}`;
        let currentDreceres = {};
        try { currentDreceres = JSON.parse(localStorage.getItem(dreceresKey) || '{}'); } catch(e) {}

        let selectedDreceraKey = null;
        const keyBtns = document.querySelectorAll('.btn-drecera-key');
        const funcBtns = document.querySelectorAll('.btn-drecera-func');

        keyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-drecera-key');
                sound.playClick();
                if (selectedDreceraKey === key) {
                    selectedDreceraKey = null;
                    btn.classList.remove('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                    const label = btn.querySelector('.drecera-status-text');
                    if (label) label.textContent = 'Tria funció';
                } else {
                    selectedDreceraKey = key;
                    keyBtns.forEach(b => {
                        b.classList.remove('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                        const label = b.querySelector('.drecera-status-text');
                        if (label) label.textContent = 'Tria funció';
                    });
                    btn.classList.add('ring-2', 'ring-amber-400', 'bg-amber-950/60', 'border-amber-400');
                    const label = btn.querySelector('.drecera-status-text');
                    if (label) label.textContent = '👉 Seleccionada';
                }
            });
        });

        funcBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const expectedKey = btn.getAttribute('data-expected-key');
                const funcVal = btn.getAttribute('data-drecera-func');

                if (!selectedDreceraKey) {
                    sound.playError();
                    btn.classList.add('ring-2', 'ring-rose-500', 'border-rose-500');
                    setTimeout(() => {
                        btn.classList.remove('ring-2', 'ring-rose-500', 'border-rose-500');
                    }, 500);
                    return;
                }

                if (selectedDreceraKey === expectedKey) {
                    currentDreceres[selectedDreceraKey] = funcVal;
                    localStorage.setItem(dreceresKey, JSON.stringify(currentDreceres));
                    sound.playSuccess();
                    selectedDreceraKey = null;
                    renderEscapeRoom(main, currentBloc, currentRepte);
                } else {
                    sound.playError();
                    btn.classList.add('bg-rose-950/80', 'border-rose-500', 'text-rose-200');
                    setTimeout(() => {
                        btn.classList.remove('bg-rose-950/80', 'border-rose-500', 'text-rose-200');
                    }, 700);
                }
            });
        });

        document.querySelectorAll('#btn-reset-dreceres').forEach(btn => {
            btn.addEventListener('click', () => {
                sound.playClick();
                localStorage.removeItem(dreceresKey);
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        // Bones pràctiques
        const bonesKey = `rdr_escape_bones_${studentId}`;
        document.querySelectorAll('.btn-bones-choice').forEach(btn => {
            btn.addEventListener('click', () => {
                const oIdx = btn.getAttribute('data-bones-idx');
                localStorage.setItem(bonesKey, oIdx);
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        document.getElementById('btn-next-phase-2')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 3);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '3');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 3: EL GRAN CLASSIFICADOR
    else if (activePhase === 3) {
        const hwKey = `rdr_escape_hw_${studentId}`;
        let currentHw = {};
        try { currentHw = JSON.parse(localStorage.getItem(hwKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-hw-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-hw-idx');
                const val = btn.getAttribute('data-hw-val');
                currentHw[idx] = val;
                localStorage.setItem(hwKey, JSON.stringify(currentHw));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        const ssooKey = `rdr_escape_ssoo_${studentId}`;
        let currentSsoo = {};
        try { currentSsoo = JSON.parse(localStorage.getItem(ssooKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-ssoo-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-ssoo-idx');
                const val = btn.getAttribute('data-ssoo-val');
                currentSsoo[idx] = val;
                localStorage.setItem(ssooKey, JSON.stringify(currentSsoo));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        const periKey = `rdr_escape_peri_${studentId}`;
        let currentPeri = {};
        try { currentPeri = JSON.parse(localStorage.getItem(periKey) || '{}'); } catch(e) {}

        document.querySelectorAll('.btn-peri-opt').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.getAttribute('data-peri-idx');
                const val = btn.getAttribute('data-peri-val');
                currentPeri[idx] = val;
                localStorage.setItem(periKey, JSON.stringify(currentPeri));
                sound.playClick();
                renderEscapeRoom(main, currentBloc, currentRepte);
            });
        });

        document.getElementById('btn-next-phase-3')?.addEventListener('click', () => {
            sound.playLevelUp();
            maxPhase = Math.max(maxPhase, 4);
            localStorage.setItem(maxPhaseKey, maxPhase.toString());
            localStorage.setItem(activePhaseKey, '4');
            renderEscapeRoom(main, currentBloc, currentRepte);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ESDEVENIMENTS FASE 4: TEST FINAL
    else if (activePhase === 4) {
        const quizKey = `rdr_escape_quiz_${studentId}`;
        let currentQuiz = {};
        try { currentQuiz = JSON.parse(localStorage.getItem(quizKey) || '{}'); } catch(e) {}

        document.querySelectorAll('input[name^="escape_final_"]').forEach(radio => {
            radio.addEventListener('change', () => {
                const name = radio.getAttribute('name');
                const qIdx = parseInt(name.replace('escape_final_', ''), 10);
                const oIdx = parseInt(radio.value, 10);
                currentQuiz[qIdx] = oIdx;
                localStorage.setItem(quizKey, JSON.stringify(currentQuiz));
            });
        });

        document.getElementById('btn-submit-escape-final')?.addEventListener('click', () => {
            const preguntes = f4Data.preguntes || [];
            let answeredAll = true;
            let encerts = 0;

            preguntes.forEach((q, qIdx) => {
                const selected = document.querySelector(`input[name="escape_final_${qIdx}"]:checked`);
                const fb = document.querySelector(`[data-final-q="${qIdx}"] .final-q-feedback`);
                if (!selected) {
                    answeredAll = false;
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-rose-950/60 border border-rose-700/60 text-rose-300';
                        fb.textContent = '⚠️ Respon a esta pregunta abans d\'entregar!';
                        fb.classList.remove('hidden');
                    }
                    return;
                }
                const optIdx = parseInt(selected.value, 10);
                const opt = q.opcions[optIdx];
                if (opt && opt.correcta) {
                    encerts++;
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-emerald-950/60 border border-emerald-700/60 text-emerald-300';
                        fb.textContent = `✓ Correcte! ${opt.exp || ''}`;
                        fb.classList.remove('hidden');
                    }
                } else {
                    if (fb) {
                        fb.className = 'final-q-feedback mt-2.5 p-2.5 rounded-xl text-xs font-semibold bg-amber-950/60 border border-amber-700/60 text-amber-300';
                        fb.textContent = `✖ Revisa-ho: ${opt ? opt.exp : ''}`;
                        fb.classList.remove('hidden');
                    }
                }
            });

            if (!answeredAll) {
                sound.playError();
                return;
            }

            const nota = encerts; // sobre 10
            sound.playLevelUp();
            state.completeRepte(currentBloc.id, currentRepte.id, 50, { nota: nota, encerts: encerts, total: 10 });

            const container = document.getElementById('modal-container');
            if (container) {
                container.innerHTML = `
                    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
                        <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                            <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                                🏆
                            </div>
                            <h3 class="text-xl font-black text-white">Escape Room Superat!</h3>
                            <div class="my-3 p-3 rounded-2xl bg-amber-950/60 border border-amber-700/60">
                                <span class="text-xs text-amber-300 block mb-0.5">Nota Test Final: ${nota} / 10</span>
                                <span class="text-2xl font-black text-amber-400">+50 XP Guanyats!</span>
                            </div>
                            <p class="text-xs text-slate-300 mb-5 leading-relaxed">
                                Enhorabona! Has desxifrat totes 4 fases de l'Escape Room, repassat el Bloc 1 i preparat el terreny per al maquinari del Bloc 2.
                            </p>
                            <button id="modal-escape-close" class="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg transition">
                                Tornar al Tauler Triomfant ➔
                            </button>
                        </div>
                    </div>
                `;
                document.getElementById('modal-escape-close')?.addEventListener('click', () => {
                    container.innerHTML = '';
                    state.setView('dashboard');
                });
            }
        });
    }
}

    // -------------------------------------------------------------
    // 7.5 MECANOGRAFIA
    // -------------------------------------------------------------
// Gimnàs interactiu de Mecanografia per a l'atenció a la diversitat

let activeMecaTab = 'entrenament'; // 'entrenament', 'ranquing'
let mecaSortBy = 'nivell'; // 'nivell', 'maxPpm', 'avgPpm', 'precisio'
let mecaClassFilter = null; // S'inicialitza automàticament a la classe de l'alumne o primera classe del docent
let mecaFilterOwnerKey = null;

let activeLessonIndex = 0;
let activeStageIndex = 0;
let activeBlocFilter = 1;
let stageMetrics = [];
let targetText = '';
let currentInput = '';
let startTime = null;
let errorCount = 0;
let isFinished = false;

function isLessonCompletedByStudent(student, lessonId) {
    return !!(student && student.mecaStats && student.mecaStats.records && student.mecaStats.records[lessonId] && student.mecaStats.records[lessonId].completions > 0);
}

function getStudentHighestSequentialAllowedIdx(student, maxUnlocked, isDirectTeacherView) {
    if (maxUnlocked <= 0) return -1;
    if (isDirectTeacherView) return Math.min(MECANOGRAFIA_LESSONS.length - 1, maxUnlocked - 1);
    let highest = 0;
    for (let i = 0; i < MECANOGRAFIA_LESSONS.length && i < maxUnlocked; i++) {
        if (i === 0 || isLessonCompletedByStudent(student, MECANOGRAFIA_LESSONS[i - 1].id)) {
            highest = i;
        } else {
            break;
        }
    }
    return highest;
}

function ensureDefaultMecaClassFilter(student) {
    const ownerKey = (state.previewStudent?.id || student?.id || state.currentTeacher?.id || 'anon') + '_' + (state.isTeacherMode && !state.previewStudent ? 'T' : 'S');
    if (mecaFilterOwnerKey !== ownerKey || !mecaClassFilter) {
        mecaFilterOwnerKey = ownerKey;
        const activeSt = state.previewStudent || student;
        if (activeSt && activeSt.classeId) {
            mecaClassFilter = activeSt.classeId;
        } else if (state.isTeacherMode) {
            const tClasses = state.getTeacherClassIds();
            mecaClassFilter = (tClasses && tClasses.length > 0) ? tClasses[0] : 'BCE';
        } else {
            mecaClassFilter = 'BCE';
        }
    }
}

function triggerMecaRankingRefresh(force = false) {
    state.refreshStudentsFromCloud(force).then(changed => {
        if (changed && state.currentView === 'mecanografia' && activeMecaTab === 'ranquing') {
            renderMecanografia();
        }
    });
}

function renderMecanografia() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    ensureDefaultMecaClassFilter(student);

    // Barra de pestanyes superiors dins de mecanografia
    const navTabsHtml = `
        <div class="flex items-center justify-center gap-2 mb-6 border-b border-slate-800 pb-3">
            <button id="tab-btn-entrenament" class="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${activeMecaTab === 'entrenament' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'}">
                <span>⌨️</span> Entrenament de Teclat
            </button>
            <button id="tab-btn-ranquing" class="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${activeMecaTab === 'ranquing' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 scale-105' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'}">
                <span>🏆</span> Classificació de Mecanografia
            </button>
        </div>
    `;

    if (activeMecaTab === 'ranquing') {
        renderMecaRanquingView(main, navTabsHtml, student);
        // Sincronització automàtica en segon pla per a veure els resultats recents dels companys sense recarregar
        triggerMecaRankingRefresh(false);
    } else {
        renderMecaExerciseView(main, navTabsHtml, student);
    }
}

// --------------------------------------------------------------------------
// VISTA 1: ENTRENAMENT DE TECLAT
// --------------------------------------------------------------------------
function renderMecaExerciseView(main, navTabsHtml, student) {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    const isGymClosed = maxUnlocked <= 0;
    const isDirectTeacherView = state.isTeacherMode && !state.previewStudent;
    const maxSeqIdx = getStudentHighestSequentialAllowedIdx(student, maxUnlocked, isDirectTeacherView);

    if (!isGymClosed && (activeLessonIndex + 1 > maxUnlocked || (!isDirectTeacherView && activeLessonIndex > maxSeqIdx))) {
        activeLessonIndex = Math.max(0, maxSeqIdx);
        activeStageIndex = 0;
        stageMetrics = [];
        targetText = '';
    }

    const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex] || MECANOGRAFIA_LESSONS[0];
    if (!isGymClosed && (!targetText || isFinished)) {
        if (activeStageIndex >= lesson.textos.length) activeStageIndex = 0;
        targetText = lesson.textos[activeStageIndex] || lesson.textos[0];
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
    }

    const lessonBloc = lesson.bloc || 1;
    if (activeBlocFilter < 1 || activeBlocFilter > MECANOGRAFIA_BLOCS.length) {
        activeBlocFilter = lessonBloc;
    }

    // Pestanyes dels 5 Blocs del Gimnàs (estil AgileFingers)
    const blocTabsHtml = MECANOGRAFIA_BLOCS.map(bl => {
        const isSel = activeBlocFilter === bl.id;
        const blocLessons = MECANOGRAFIA_LESSONS.filter(l => l.bloc === bl.id);
        const doneInBloc = blocLessons.filter(l => isLessonCompletedByStudent(student, l.id)).length;
        const isBlocOpen = maxUnlocked >= bl.rang[0];
        return `
            <button data-meca-bloc="${bl.id}" class="btn-select-meca-bloc px-3 py-1.5 rounded-xl text-[11px] font-black transition-all flex items-center gap-1.5 cursor-pointer border ${isSel ? 'bg-amber-500/20 text-amber-200 border-amber-400/80 shadow' : (isBlocOpen ? 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-slate-500' : 'bg-slate-950/70 text-slate-500 border-slate-800 opacity-70')}">
                <span>${isBlocOpen ? bl.icona : '🔒'}</span>
                <span>${bl.nom}</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-full ${doneInBloc === blocLessons.length ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${doneInBloc}/${blocLessons.length}</span>
            </button>
        `;
    }).join('');

    // Llistat de les 5 lliçons del bloc seleccionat respectant el bloqueig docent + ordre seqüencial
    const levelsNavHtml = MECANOGRAFIA_LESSONS.map((l, idx) => ({ l, idx }))
        .filter(({ l }) => l.bloc === activeBlocFilter)
        .map(({ l, idx }) => {
            const isCurrent = !isGymClosed && idx === activeLessonIndex;
            const isOpenByTeacher = (idx + 1) <= maxUnlocked;
            const isSeqAllowed = isDirectTeacherView || idx <= maxSeqIdx;
            const alreadyDone = isLessonCompletedByStudent(student, l.id);

            if (isOpenByTeacher && isSeqAllowed) {
                return `
                    <button data-level-idx="${idx}" class="btn-select-level px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${isCurrent ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-amber-500/30 scale-105' : (alreadyDone ? 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-700/60' : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/60')}">
                        <span>${alreadyDone ? '✓' : '⌨️'}</span>
                        <span>Lliçó ${idx + 1}</span>
                        <span class="text-[10px] opacity-80">(+${l.puntsPerSuperacio} XP)</span>
                    </button>
                `;
            } else if (isOpenByTeacher && !isSeqAllowed) {
                return `
                    <button data-seq-locked="${idx + 1}" class="btn-seq-locked-level px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-950/70 border border-amber-900/40 text-slate-400 opacity-75 cursor-not-allowed flex items-center gap-1" title="Supera primer la Lliçó ${idx} per desbloquejar esta!">
                        <span>⏳</span> Lliçó ${idx + 1}
                    </button>
                `;
            } else {
                return `
                    <button data-locked-level="${idx + 1}" class="btn-locked-level px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-950/70 border border-slate-800 text-slate-500 opacity-60 cursor-not-allowed flex items-center gap-1" title="${maxUnlocked === 0 ? 'Gimnàs tancat pel professorat' : `Esta lliçó està bloquejada pel professor (Obertes de l'1 al ${maxUnlocked})`}">
                        <span>🔒</span> Lliçó ${idx + 1}
                    </button>
                `;
            }
        }).join('');

    // Indicador visual de fases de la lliçó actual (Fase 1/3 -> 2/3 -> 3/3)
    const stagesPillsHtml = !isGymClosed ? lesson.textos.map((_, sIdx) => {
        const isDoneStage = sIdx < activeStageIndex;
        const isCurStage = sIdx === activeStageIndex;
        return `
            <span class="px-2.5 py-1 rounded-lg text-[10px] font-black border ${isDoneStage ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300' : (isCurStage ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse' : 'bg-slate-950 border-slate-800 text-slate-500')}">
                ${isDoneStage ? '✓ ' : ''}Fase ${sIdx + 1}/${lesson.textos.length}
            </span>
        `;
    }).join('') : '';

    const totalDoneAll = MECANOGRAFIA_LESSONS.filter(l => isLessonCompletedByStudent(student, l.id)).length;

    // Dibuixar el text amb colors segons s'escriu (només si el gimnàs està obert!)
    const renderedTextHtml = !isGymClosed ? buildRenderedTextHtml(targetText, currentInput) : '';
    const nextChar = !isGymClosed ? (targetText[currentInput.length] || '') : '';
    const keyboardHtml = !isGymClosed ? renderVirtualKeyboard(nextChar) : '';

    const teacherInfoBanner = isDirectTeacherView ? `
        <div class="mb-4 p-3 rounded-2xl bg-purple-950/50 border border-purple-700/50 text-purple-200 text-xs flex flex-wrap items-center justify-between gap-2">
            <span>👨‍🏫 <strong>Mode Professorat:</strong> Pots provar totes les ${MECANOGRAFIA_LESSONS.length} lliçons. Configuració actual per a l'alumnat: ${state.getTeacherClasses().map(c => `<strong>${c.id}</strong>: ${state.getClassMecaMaxLevel(c.id) === 0 ? '🔒 Tancat' : `1–${state.getClassMecaMaxLevel(c.id)}`}`).join(' · ')}</span>
        </div>
    ` : '';

    const reqText = lesson.minPpm > 0
        ? `≥ ${lesson.minPrecisio || 88}% precisió i ≥ ${lesson.minPpm} PPM`
        : `≥ ${lesson.minPrecisio || 88}% precisió`;

    const exerciseBodyHtml = isGymClosed ? `
        <!-- Gimnàs bloquejat (Nivell 0): NO es renderitza cap caixa d'escriptura ni input actiu -->
        <div class="bg-slate-900 border-2 border-amber-600/50 rounded-3xl p-8 sm:p-10 text-center shadow-2xl">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-4xl shadow-lg">
                🔒
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-white mb-2">Gimnàs de Mecanografia Tancat</h2>
            <p class="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mb-5">
                Les 25 lliçons del curs de mecanografia estan tancades actualment pel professorat.
                Quan el professor òbriga el primer bloc des del panell de control, podràs entrenar ací quan acabes les tasques de classe!
            </p>
            <button id="btn-closed-back-dashboard" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg transition cursor-pointer">
                🗺️ Tornar als Reptes de Classe
            </button>
        </div>
    ` : `
        <!-- Panell d'escriptura -->
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl relative">
            <!-- Barra de fases i requisit mínim -->
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800/80">
                <div class="flex items-center gap-1.5 flex-wrap">
                    ${stagesPillsHtml}
                </div>
                <span class="text-[11px] font-extrabold text-cyan-300 bg-cyan-950/50 border border-cyan-700/50 px-2.5 py-1 rounded-lg">
                    🎯 Objectiu d'aprovat: ${reqText}
                </span>
            </div>

            <!-- Estadístiques en temps real -->
            <div class="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-800 text-xs sm:text-sm font-bold">
                <div class="flex items-center gap-2 text-cyan-400">
                    <span>⚡ Velocitat:</span>
                    <span id="stat-ppm" class="text-base sm:text-lg font-black text-white">0 PPM</span>
                </div>
                <div class="flex items-center gap-2 text-emerald-400">
                    <span>🎯 Precisió:</span>
                    <span id="stat-precisio" class="text-base sm:text-lg font-black text-white">100%</span>
                </div>
                <div class="flex items-center gap-2 text-amber-400">
                    <span>⏳ Progrés:</span>
                    <span id="stat-progres" class="text-base sm:text-lg font-black text-white">${currentInput.length} / ${targetText.length}</span>
                </div>
            </div>

            <!-- Caixa de visualització de text amb suport complet de salt de línia i sense desbordament -->
            <div id="typing-display" class="font-mono text-base sm:text-lg md:text-xl p-6 rounded-2xl bg-slate-950/90 border border-slate-800/80 leading-relaxed sm:leading-loose tracking-wide min-h-[140px] max-h-[260px] overflow-y-auto whitespace-pre-wrap break-words select-none transition-all cursor-text shadow-inner">
                <div class="w-full">${renderedTextHtml}</div>
            </div>

            <!-- Input amagat però enfocat per a capturar tecles -->
            <input id="hidden-typing-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" class="opacity-0 absolute inset-0 cursor-text h-full w-full" />

            <div class="mt-4 text-center">
                <span class="text-xs text-slate-400 flex items-center justify-center gap-2">
                    <span>💡</span> Fes clic sobre la caixa de text i escriu amb calma buscant precisió. Completa les ${lesson.textos.length} fases per superar la lliçó!
                </span>
            </div>
        </div>

        <!-- Teclat Visual -->
        <div class="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-5 shadow-lg">
            <div class="text-center mb-3">
                <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">
                    Guia Visual de Dits (Dits guia: <span class="text-amber-400">${lesson.ditsGuia}</span>)
                </span>
            </div>
            <div id="virtual-keyboard-container">
                ${keyboardHtml}
            </div>
        </div>
    `;

    main.innerHTML = `
        <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2 flex-wrap justify-end">
                    ${student ? `
                        <span class="text-xs font-black text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
                            ✓ ${totalDoneAll} / ${MECANOGRAFIA_LESSONS.length} lliçons
                        </span>
                    ` : ''}
                    ${isGymClosed ? `
                        <span class="text-xs font-black text-rose-300 bg-rose-950/60 border border-rose-700/50 px-3 py-1.5 rounded-xl">
                            🔒 Tancat pel professorat
                        </span>
                    ` : `
                        <span class="text-xs font-black text-amber-400 bg-amber-950/60 border border-amber-700/50 px-3 py-1.5 rounded-xl">
                            ⚡ +${lesson.puntsPerSuperacio} XP (1r cop per lliçó)
                        </span>
                    `}
                </div>
            </div>

            ${navTabsHtml}
            ${teacherInfoBanner}

            <!-- Alerta dinàmica de nivell bloquejat -->
            <div id="meca-locked-alert" class="hidden mb-4 p-3.5 rounded-2xl bg-amber-950/80 border border-amber-500/70 text-amber-200 text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-lg"></div>

            <!-- Hero Gimnàs -->
            <div class="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-900/50 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <div class="flex items-center gap-2 text-xs font-black text-amber-400 uppercase tracking-widest">
                        ⌨️ Curs de Mecanografia • 5 Blocs Progressius
                    </div>
                    <span class="text-xs font-bold text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
                        ${isGymClosed ? `0 de ${MECANOGRAFIA_LESSONS.length} lliçons obertes` : `Lliçó ${activeLessonIndex + 1} de ${MECANOGRAFIA_LESSONS.length}`}
                    </span>
                </div>
                <h1 class="text-xl sm:text-3xl font-black text-white tracking-tight mb-2">
                    ${isGymClosed ? 'Gimnàs de Mecanografia (Tancat)' : lesson.titol}
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    ${isGymClosed ? 'Quan el professor desbloquege el primer bloc, apareixeran disponibles les lliçons ací baix per entrenar velocitat i precisió.' : lesson.descripcio}
                </p>

                <!-- Barra d'insígnies automàtiques del Gimnàs -->
                <div class="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 15 ? 'bg-amber-950/70 border-amber-500/60 text-amber-300' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🥉 Blocs 1–3 (15/25): Mecanògraf Bronze</span>
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 20 ? 'bg-slate-800 border-slate-400/70 text-slate-100' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🥈 Bloc 4 (20/25): Mecanògraf Plata</span>
                    <span class="px-2.5 py-1 rounded-lg border ${totalDoneAll >= 25 ? 'bg-yellow-950/80 border-yellow-400 text-yellow-300' : 'bg-slate-950/60 border-slate-800 text-slate-400'}">🏆 Bloc 5 (25/25): Mestre del Teclat (+1 🪙)</span>
                </div>

                <!-- Selectors de bloc i lliçó -->
                <div class="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
                    <div class="flex flex-wrap items-center gap-1.5">
                        ${blocTabsHtml}
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        ${levelsNavHtml}
                    </div>
                </div>
            </div>

            ${exerciseBodyHtml}
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-closed-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.setView('dashboard');
    });

    document.getElementById('tab-btn-entrenament')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('tab-btn-ranquing')?.addEventListener('click', () => {
        activeMecaTab = 'ranquing';
        sound.playClick();
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });

    document.querySelectorAll('.btn-select-meca-bloc').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = parseInt(btn.getAttribute('data-meca-bloc'), 10);
            if (!isNaN(bId)) {
                activeBlocFilter = bId;
                sound.playClick();
                renderMecanografia();
            }
        });
    });

    document.querySelectorAll('.btn-select-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-level-idx'), 10);
            if (isNaN(idx) || idx + 1 > state.getMecaMaxUnlockedLevel()) return;
            if (!isDirectTeacherView && idx > maxSeqIdx) return;
            activeLessonIndex = idx;
            activeStageIndex = 0;
            stageMetrics = [];
            activeBlocFilter = MECANOGRAFIA_LESSONS[idx].bloc || 1;
            targetText = MECANOGRAFIA_LESSONS[idx].textos[0];
            currentInput = '';
            startTime = null;
            errorCount = 0;
            isFinished = false;
            sound.playClick();
            renderMecanografia();
        });
    });

    document.querySelectorAll('.btn-seq-locked-level').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playError();
            const seqLvl = parseInt(btn.getAttribute('data-seq-locked'), 10);
            const alertEl = document.getElementById('meca-locked-alert');
            if (alertEl) {
                alertEl.innerHTML = `<span>⏳</span> <span><strong>Ordre progressiu:</strong> Per desbloquejar la Lliçó ${seqLvl}, primer has de superar totes les fases de la <strong>Lliçó ${seqLvl - 1}</strong>!</span>`;
                alertEl.classList.remove('hidden');
                setTimeout(() => alertEl.classList.add('hidden'), 5000);
            }
        });
    });

    document.querySelectorAll('.btn-locked-level').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playError();
            const lockedLvl = btn.getAttribute('data-locked-level');
            const alertEl = document.getElementById('meca-locked-alert');
            if (alertEl) {
                if (maxUnlocked === 0) {
                    alertEl.innerHTML = `<span>🚧</span> <span><strong>Gimnàs tancat:</strong> Les lliçons s'obriran quan el professor active el primer bloc!</span>`;
                } else {
                    alertEl.innerHTML = `<span>🔒</span> <span><strong>Lliçó ${lockedLvl} bloquejada pel professorat:</strong> Actualment estan obertes de la 1 a la ${maxUnlocked}. Continua entrenant per a quan s'òbriga el següent bloc!</span>`;
                }
                alertEl.classList.remove('hidden');
                setTimeout(() => alertEl.classList.add('hidden'), 5000);
            }
        });
    });

    if (!isGymClosed) {
        const inputEl = document.getElementById('hidden-typing-input');
        const displayEl = document.getElementById('typing-display');

        if (inputEl) {
            inputEl.focus();
            inputEl.addEventListener('input', (e) => {
                handleTyping(e.target.value);
                e.target.value = '';
            });

            displayEl?.addEventListener('click', () => {
                inputEl.focus();
            });
        }
    }
}

// --------------------------------------------------------------------------
// VISTA 2: CLASSIFICACIÓ / SUBRÀNQUING DE MECANOGRAFIA (REQUISIT 5)
// --------------------------------------------------------------------------
function renderMecaRanquingView(main, navTabsHtml, student) {
    const allStudents = [...state.students];

    // Calcular dades estadístiques per a cadascun
    const studentData = allStudents.map(s => {
        const summary = calculateMecaSummary(s);
        return {
            ...s,
            summary
        };
    });

    // Filtre de classe
    let filteredList = studentData;
    if (mecaClassFilter !== 'global') {
        filteredList = studentData.filter(s => s.classeId === mecaClassFilter);
    }

    // Ordenació segons criteri triat
    filteredList.sort((a, b) => {
        if (mecaSortBy === 'nivell') {
            if (b.summary.maxLevel !== a.summary.maxLevel) {
                return b.summary.maxLevel - a.summary.maxLevel;
            }
            return b.summary.avgPpm - a.summary.avgPpm;
        } else if (mecaSortBy === 'maxPpm') {
            if (b.summary.maxPpm !== a.summary.maxPpm) {
                return b.summary.maxPpm - a.summary.maxPpm;
            }
            return b.summary.avgPpm - a.summary.avgPpm;
        } else if (mecaSortBy === 'avgPpm') {
            if (b.summary.avgPpm !== a.summary.avgPpm) {
                return b.summary.avgPpm - a.summary.avgPpm;
            }
            return b.summary.maxPpm - a.summary.maxPpm;
        } else if (mecaSortBy === 'avgPrecisio' || mecaSortBy === 'precisio') {
            if (b.summary.avgPrecisio !== a.summary.avgPrecisio) {
                return b.summary.avgPrecisio - a.summary.avgPrecisio;
            }
            return b.summary.bestPrecisio - a.summary.bestPrecisio;
        } else if (mecaSortBy === 'bestPrecisio') {
            if (b.summary.bestPrecisio !== a.summary.bestPrecisio) {
                return b.summary.bestPrecisio - a.summary.bestPrecisio;
            }
            return b.summary.avgPrecisio - a.summary.avgPrecisio;
        }
        return (b.punts || 0) - (a.punts || 0);
    });

    // Podi Top 3
    const top1 = filteredList[0] || null;
    const top2 = filteredList[1] || null;
    const top3 = filteredList[2] || null;

    const podiHtml = filteredList.length > 0 ? `
        <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-8 items-end">
            <!-- 2n lloc -->
            ${top2 ? `
                <div class="bg-slate-900/90 border border-slate-700/60 rounded-2xl p-3 sm:p-4 text-center shadow-lg flex flex-col items-center">
                    <span class="text-3xl sm:text-4xl mb-1">🥈</span>
                    <span class="text-xs sm:text-sm font-bold text-white truncate max-w-[90px] sm:max-w-[120px]" title="${state.isTeacherMode ? (top2.nomReal || top2.alies) : (top2.alies || top2.nomReal)}">${state.isTeacherMode ? (top2.nomReal || top2.alies || `Alumne ${top2.nia || ''}`) : (top2.alies || top2.nomReal || `Alumne ${top2.nia || ''}`)}</span>
                    <span class="text-[11px] font-black text-amber-400 mt-1">${top2.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">${top2.summary.avgPrecisio}% prec. mitjana</span>
                    <div class="w-full h-10 bg-slate-800 rounded-t-lg mt-2 flex items-center justify-center font-black text-xs text-slate-400">2n</div>
                </div>
            ` : '<div class="opacity-0"></div>'}

            <!-- 1r lloc -->
            ${top1 ? `
                <div class="bg-gradient-to-b from-amber-950/70 to-slate-900 border-2 border-amber-500/80 rounded-2xl p-4 text-center shadow-2xl flex flex-col items-center scale-105">
                    <span class="text-4xl sm:text-5xl mb-1">🥇</span>
                    <span class="text-xs sm:text-base font-black text-amber-300 truncate max-w-[100px] sm:max-w-[140px]" title="${state.isTeacherMode ? (top1.nomReal || top1.alies) : (top1.alies || top1.nomReal)}">${state.isTeacherMode ? (top1.nomReal || top1.alies || `Alumne ${top1.nia || ''}`) : (top1.alies || top1.nomReal || `Alumne ${top1.nia || ''}`)}</span>
                    <span class="text-xs sm:text-sm font-black text-white mt-1">${top1.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">Mitjana: ${top1.summary.avgPrecisio}% (Màx: ${top1.summary.bestPrecisio}%)</span>
                    <div class="w-full h-16 bg-gradient-to-t from-amber-600 to-amber-500 rounded-t-lg mt-2 flex items-center justify-center font-black text-sm text-slate-950 shadow-md">1r Campió</div>
                </div>
            ` : '<div class="opacity-0"></div>'}

            <!-- 3r lloc -->
            ${top3 ? `
                <div class="bg-slate-900/90 border border-slate-700/60 rounded-2xl p-3 sm:p-4 text-center shadow-lg flex flex-col items-center">
                    <span class="text-3xl sm:text-4xl mb-1">🥉</span>
                    <span class="text-xs sm:text-sm font-bold text-white truncate max-w-[90px] sm:max-w-[120px]" title="${state.isTeacherMode ? (top3.nomReal || top3.alies) : (top3.alies || top3.nomReal)}">${state.isTeacherMode ? (top3.nomReal || top3.alies || `Alumne ${top3.nia || ''}`) : (top3.alies || top3.nomReal || `Alumne ${top3.nia || ''}`)}</span>
                    <span class="text-[11px] font-black text-amber-400 mt-1">${top3.summary.maxPpm} PPM</span>
                    <span class="text-[10px] text-emerald-400 font-bold">${top3.summary.avgPrecisio}% prec. mitjana</span>
                    <div class="w-full h-7 bg-slate-800 rounded-t-lg mt-2 flex items-center justify-center font-black text-xs text-slate-400">3r</div>
                </div>
            ` : '<div class="opacity-0"></div>'}
        </div>
    ` : '';

    // Taula de resultats
    const rowsHtml = filteredList.length === 0 ? `
        <tr>
            <td colspan="8" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">⌨️</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha dades registrades per a esta classe al núvol.</p>
                <p class="text-xs text-slate-500 mt-1">A mesura que els alumnes completen exercicis de mecanografia a classe, apareixeran ací ordenats.</p>
            </td>
        </tr>
    ` : filteredList.map((s, idx) => {
        const isCurrent = student && s.id === student.id;
        const avatarObj = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const pos = idx + 1;

        let medal = `#${pos}`;
        if (pos === 1) medal = '🥇';
        else if (pos === 2) medal = '🥈';
        else if (pos === 3) medal = '🥉';

        const displayName = state.isTeacherMode
            ? (s.nomReal || s.alies || `Alumne ${s.nia || ''}`)
            : (s.alies || s.nomReal || `Alumne ${s.nia || ''}`);

        const aliasSubtext = (state.isTeacherMode && s.nomReal && s.alies)
            ? `<span class="text-[10px] text-purple-300 font-semibold block">Àlies: «${s.alies}»</span>`
            : (state.isTeacherMode && !s.alies ? `<span class="text-[10px] text-amber-400/90 italic block">Pendent d'àlies</span>` : '');

        const niaBadge = (state.isTeacherMode && s.nia)
            ? `<span class="text-[9px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-800/60 px-1.5 py-0.2 rounded font-bold">NIA: ${s.nia}</span>`
            : '';

        return `
            <tr class="border-b border-slate-800/80 transition-colors ${isCurrent ? 'bg-amber-950/30 text-amber-200 font-bold border-l-4 border-l-amber-500' : 'hover:bg-slate-800/40 text-slate-300'}">
                <td class="px-3 sm:px-4 py-3.5 text-center text-sm font-black whitespace-nowrap">
                    ${medal}
                </td>
                <td class="px-3 sm:px-4 py-3.5 flex items-center gap-2.5">
                    <span class="text-2xl">${avatarObj.icon}</span>
                    <div class="flex flex-col text-left">
                        <span class="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 flex-wrap">
                            ${displayName}
                            ${isCurrent ? '<span class="text-[10px] bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded-full">Tu</span>' : ''}
                            ${niaBadge}
                        </span>
                        ${aliasSubtext}
                        <span class="text-[10px] text-slate-400">
                            ${s.grupId ? `1r ${s.grupId.replace('1', '')}` : `Classe ${s.classeId}`}
                        </span>
                    </div>
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-xs text-center font-bold">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${s.summary.maxLevel > 0 ? 'bg-blue-950 text-blue-300 border border-blue-600/40' : 'bg-slate-800 text-slate-400'}">
                        Nivell ${s.summary.maxLevel || 1} / 15
                    </span>
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-amber-400 text-xs sm:text-sm">
                    ${s.summary.maxPpm > 0 ? `${s.summary.maxPpm} PPM` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-bold text-cyan-300 text-xs sm:text-sm hidden sm:table-cell">
                    ${s.summary.avgPpm > 0 ? `${s.summary.avgPpm} PPM` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-emerald-400 text-xs sm:text-sm">
                    ${s.summary.avgPrecisio > 0 ? `${s.summary.avgPrecisio}%` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-bold text-teal-300 text-xs sm:text-sm hidden md:table-cell">
                    ${s.summary.bestPrecisio > 0 ? `${s.summary.bestPrecisio}%` : '<span class="text-slate-600">-</span>'}
                </td>
                <td class="px-3 sm:px-4 py-3.5 text-right font-black text-amber-400 text-xs sm:text-sm hidden lg:table-cell">
                    ${s.punts || 0} XP
                </td>
            </tr>
        `;
    }).join('');

    main.innerHTML = `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
                <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-4">
                <button id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition">
                    ← Arrere
                </button>
                <div class="flex items-center gap-2">
                    <button id="btn-refresh-meca-rank" class="flex items-center gap-1.5 text-xs font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 px-3 py-2 rounded-xl border border-cyan-700/60 transition cursor-pointer" title="Actualitzar dades dels companys des del servidor">
                        🔄 Actualitzar
                    </button>
                    <button id="btn-back-to-practice" class="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 px-4 py-2 rounded-xl shadow-lg transition">
                        ⌨️ Tornar a l'Entrenament
                    </button>
                </div>
            </div>

            ${navTabsHtml}

            <!-- Hero Rànquing Mecanografia -->
            <div class="bg-gradient-to-r from-amber-950/60 via-slate-900 to-orange-950/40 border border-amber-900/50 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/50 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                    🏆 Gimnàs de Teclat • Tauler d'Honor
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    Classificació de Mecanografia
                </h1>
                <p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Consulta el rànquing d'agilitat i velocitat. Pots ordenar per nivell superat, per velocitat punta (PPM màxim), per mitjana o per precisió mitjana.
                </p>

                <!-- Selectors de filtre de classe (classes primer, Global al final) -->
                <div class="flex flex-wrap items-center justify-center gap-2 mt-5">
                    <button data-class-filter="BCE" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'BCE' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe BCE (B, C, E)
                    </button>
                    <button data-class-filter="FG" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'FG' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe FG (F, G)
                    </button>
                    <button data-class-filter="AD" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'AD' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏫 Classe AD (A, D)
                    </button>
                    <button data-class-filter="global" class="btn-class-filter px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mecaClassFilter === 'global' ? 'bg-amber-500 text-slate-950 shadow-md font-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🌍 Global 1r ESO
                    </button>
                </div>
            </div>

            ${podiHtml}

            <!-- Selector de criteris d'ordenació (Requisit 5) -->
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <span class="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                    <span>⚡</span> Ordenar la classificació per:
                </span>
                <div class="flex flex-wrap items-center gap-2">
                    <button data-sort="nivell" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'nivell' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🥇 Nivell Assolit
                    </button>
                    <button data-sort="maxPpm" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'maxPpm' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        ⚡ PPM Màxim
                    </button>
                    <button data-sort="avgPpm" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'avgPpm' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        📊 PPM Mitjà
                    </button>
                    <button data-sort="avgPrecisio" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${(mecaSortBy === 'avgPrecisio' || mecaSortBy === 'precisio') ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🎯 Precisió Mitjana
                    </button>
                    <button data-sort="bestPrecisio" class="btn-sort-meca px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${mecaSortBy === 'bestPrecisio' ? 'bg-amber-500 text-slate-950 font-black shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        ⭐ Precisió Màx.
                    </button>
                </div>
            </div>

            <!-- Taula de classificació -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-950/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                                <th class="px-3 sm:px-4 py-3 text-center w-12">Pos.</th>
                                <th class="px-3 sm:px-4 py-3">Alumne</th>
                                <th class="px-3 sm:px-4 py-3 text-center">Nivell Màx.</th>
                                <th class="px-3 sm:px-4 py-3 text-right">PPM Màxim</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden sm:table-cell">PPM Mitjà</th>
                                <th class="px-3 sm:px-4 py-3 text-right">Precisió Mitjana</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden md:table-cell">Precisió Màx.</th>
                                <th class="px-3 sm:px-4 py-3 text-right hidden lg:table-cell">Punts XP</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-800/60">
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    // Connectar esdeveniments
    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-back-to-practice')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('tab-btn-entrenament')?.addEventListener('click', () => {
        activeMecaTab = 'entrenament';
        sound.playClick();
        renderMecanografia();
    });

    document.getElementById('btn-refresh-meca-rank')?.addEventListener('click', () => {
        sound.playClick();
        triggerMecaRankingRefresh(true);
    });

    document.getElementById('tab-btn-ranquing')?.addEventListener('click', () => {
        activeMecaTab = 'ranquing';
        sound.playClick();
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });

    document.querySelectorAll('.btn-class-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            mecaClassFilter = btn.getAttribute('data-class-filter');
            sound.playClick();
            renderMecanografia();
        });
    });

    document.querySelectorAll('.btn-sort-meca').forEach(btn => {
        btn.addEventListener('click', () => {
            mecaSortBy = btn.getAttribute('data-sort');
            sound.playClick();
            renderMecanografia();
        });
    });
}

// --------------------------------------------------------------------------
// LÒGICA D'ESCRIPTURA I GESTIÓ DE TEXTOS
// --------------------------------------------------------------------------
function buildRenderedTextHtml(target, input) {
    let html = '';
    for (let i = 0; i < target.length; i++) {
        const char = target[i];
        if (i < input.length) {
            if (input[i] === char) {
                html += `<span class="text-emerald-400 font-bold">${escapeChar(char)}</span>`;
            } else {
                html += `<span class="bg-rose-950/80 text-rose-300 underline font-bold">${escapeChar(char)}</span>`;
            }
        } else if (i === input.length) {
            if (char === ' ') {
                html += `<span class="active-cursor bg-amber-400 text-slate-950 font-black px-1 rounded animate-pulse underline select-none">&nbsp;</span>`;
            } else {
                html += `<span class="active-cursor bg-amber-400 text-slate-950 font-black px-0.5 rounded animate-pulse">${escapeChar(char)}</span>`;
            }
        } else {
            html += `<span class="text-slate-500">${escapeChar(char)}</span>`;
        }
    }
    return html;
}

function handleTyping(val) {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    if (isFinished || !targetText || maxUnlocked <= 0 || activeLessonIndex + 1 > maxUnlocked) return;

    if (!startTime) {
        startTime = Date.now();
    }

    const lastCharTyped = val.slice(-1);
    if (!lastCharTyped) return;

    const expectedChar = targetText[currentInput.length];
    
    if (lastCharTyped === expectedChar) {
        currentInput += lastCharTyped;
        sound.playKeypress();
    } else {
        errorCount++;
        sound.playError();
    }

    // Càlcul de mètriques
    const elapsedMinutes = Math.max(0.01, (Date.now() - startTime) / 60000);
    const wordsTyped = currentInput.length / 5;
    const ppm = Math.round(wordsTyped / elapsedMinutes);
    const totalStrokes = currentInput.length + errorCount;
    const precisio = totalStrokes > 0 ? Math.round((currentInput.length / totalStrokes) * 100) : 100;

    // Actualitzar textos d'estadístiques
    const ppmEl = document.getElementById('stat-ppm');
    const precEl = document.getElementById('stat-precisio');
    const progEl = document.getElementById('stat-progres');
    if (ppmEl) ppmEl.textContent = `${ppm} PPM`;
    if (precEl) precEl.textContent = `${precisio}%`;
    if (progEl) progEl.textContent = `${currentInput.length} / ${targetText.length}`;

    // Si ha acabat el text d'esta fase
    if (currentInput.length >= targetText.length) {
        const maxUnlocked = state.getMecaMaxUnlockedLevel();
        if (maxUnlocked <= 0 || activeLessonIndex + 1 > maxUnlocked) return;
        isFinished = true;
        const lesson = MECANOGRAFIA_LESSONS[activeLessonIndex];
        const minPrec = lesson.minPrecisio || 88;
        const minPpm = lesson.minPpm || 0;

        // Comprovar requisits mínims de precisió i PPM per aprovar la fase
        if (precisio < minPrec || ppm < minPpm) {
            sound.playError();
            showMecanografiaRetryModal(lesson, activeStageIndex, ppm, precisio, minPrec, minPpm);
            return;
        }

        // Guardar mètriques d'esta fase superada
        stageMetrics[activeStageIndex] = {
            ppm,
            precisio,
            chars: currentInput.length,
            errors: errorCount
        };

        // Si queden fases dins la mateixa lliçó -> passar a la següent fase
        if (activeStageIndex + 1 < lesson.textos.length) {
            sound.playSuccess();
            showMecanografiaStageModal(lesson, activeStageIndex, ppm, precisio);
            return;
        }

        // Ha completat TOTES les fases de la lliçó! Calcular mitjana global i precisió total real
        const validStages = stageMetrics.filter(Boolean);
        const avgPpm = Math.round(validStages.reduce((acc, m) => acc + m.ppm, 0) / Math.max(1, validStages.length));
        const sumChars = validStages.reduce((acc, m) => acc + m.chars, 0);
        const sumErrors = validStages.reduce((acc, m) => acc + m.errors, 0);
        const lessonPrecisio = (sumChars + sumErrors) > 0 ? Math.round((sumChars / (sumChars + sumErrors)) * 100) : 100;

        const punts = lesson.puntsPerSuperacio;
        const res = state.recordMecanografia(lesson.id, avgPpm, lessonPrecisio, punts);
        if (res && res.blocked) return;

        // Mostrar celebració completa amb XP reals i noves insígnies automàtiques desbloquejades
        showMecanografiaCompletionModal(
            avgPpm,
            lessonPrecisio,
            res ? res.awardedPoints : punts,
            res ? res.alreadyCompleted : false,
            res ? (res.newBadges || []) : []
        );
        return;
    }

    // Actualitzar el display i el teclat visual en directe
    updateTypingDisplay();
}

function updateTypingDisplay() {
    const display = document.getElementById('typing-display');
    if (!display) return;

    const rendered = buildRenderedTextHtml(targetText, currentInput);
    display.innerHTML = `<div class="w-full">${rendered}</div>`;

    const kbContainer = document.getElementById('virtual-keyboard-container');
    if (kbContainer) {
        const nextChar = targetText[currentInput.length] || '';
        kbContainer.innerHTML = renderVirtualKeyboard(nextChar);
    }

    // Desplaçar el cursor actiu suaument a la vista per a textos llargs
    const cursor = display.querySelector('.active-cursor');
    if (cursor) {
        cursor.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
}

// Teclat visual QWERTY amb fila numèrica i suport d'accents
function renderVirtualKeyboard(activeChar) {
    const row0 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
    const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ', 'ç'];
    const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '-'];

    const normalizeChar = (c) => (c || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const normActive = normalizeChar(activeChar);

    const renderKey = (k) => {
        const isExactMatch = activeChar.toLowerCase() === k.toLowerCase();
        const isBaseMatch = normActive === k.toLowerCase();
        const isHighlighted = isExactMatch || isBaseMatch;

        return `
            <div class="h-8 sm:h-9 px-2 sm:px-2.5 rounded-lg flex items-center justify-center font-bold text-xs transition-all uppercase ${isHighlighted ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/30 scale-110 font-black' : 'bg-slate-800 text-slate-300 border border-slate-700/80'}">
                ${k}
            </div>
        `;
    };

    return `
        <div class="flex flex-col items-center gap-1.5 max-w-2xl mx-auto select-none">
            <div class="flex gap-1">${row0.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row1.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row2.map(renderKey).join('')}</div>
            <div class="flex gap-1">${row3.map(renderKey).join('')}</div>
            <div class="flex gap-1 mt-1">
                <div class="h-8 sm:h-9 w-48 sm:w-64 rounded-lg flex items-center justify-center font-bold text-xs bg-slate-800 text-slate-400 border border-slate-700 ${activeChar === ' ' ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/30 font-black' : ''}">
                    Espai
                </div>
            </div>
        </div>
    `;
}

function showMecanografiaRetryModal(lesson, stageIdx, ppm, precisio, minPrec, minPpm) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const reasons = [];
    if (precisio < minPrec) reasons.push(`Precisió: <strong>${precisio}%</strong> (cal mínim <strong>${minPrec}%</strong>)`);
    if (ppm < minPpm) reasons.push(`Velocitat: <strong>${ppm} PPM</strong> (cal mínim <strong>${minPpm} PPM</strong>)`);

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-rose-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-rose-950/80 border border-rose-500/50 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                    🎯
                </div>
                <h3 class="text-xl font-black text-white">Quasi ho tens!</h3>
                <p class="text-xs text-slate-400 mt-1 mb-4">Fase ${stageIdx + 1} de ${lesson.textos.length} — Encara no s'ha arribat a l'objectiu mínim</p>
                <div class="p-3 rounded-2xl bg-rose-950/35 border border-rose-700/40 text-xs text-rose-200 space-y-1 mb-4">
                    ${reasons.map(r => `<p>• ${r}</p>`).join('')}
                </div>
                <p class="text-[11px] text-slate-400 mb-5 leading-relaxed">
                    Consell: baixa un poc el ritme, col·loca els dits a la fila guia i busca escriure sense errades. La velocitat arriba sola!
                </p>
                <button id="modal-retry-stage" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                    🔄 Repetir Fase ${stageIdx + 1}/${lesson.textos.length}
                </button>
            </div>
        </div>
    `;

    document.getElementById('modal-retry-stage')?.addEventListener('click', () => {
        container.innerHTML = '';
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
        renderMecanografia();
    });
}

function showMecanografiaStageModal(lesson, stageIdx, ppm, precisio) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-emerald-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                    ✓
                </div>
                <h3 class="text-xl font-black text-white">Fase ${stageIdx + 1}/${lesson.textos.length} Superada!</h3>
                <p class="text-xs text-slate-400 mt-1">Continua per completar la lliçó i sumar els +${lesson.puntsPerSuperacio} XP</p>
                <div class="grid grid-cols-2 gap-2 my-4">
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-cyan-400">${ppm}</span>
                        <span class="block text-[10px] text-slate-400">PPM</span>
                    </div>
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-emerald-400">${precisio}%</span>
                        <span class="block text-[10px] text-slate-400">Precisió</span>
                    </div>
                </div>
                <button id="modal-next-stage" class="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                    Següent Fase (${stageIdx + 2}/${lesson.textos.length}) ➔
                </button>
            </div>
        </div>
    `;

    document.getElementById('modal-next-stage')?.addEventListener('click', () => {
        container.innerHTML = '';
        activeStageIndex = stageIdx + 1;
        targetText = lesson.textos[activeStageIndex];
        currentInput = '';
        startTime = null;
        errorCount = 0;
        isFinished = false;
        renderMecanografia();
    });
}

function showMecanografiaCompletionModal(ppm, precisio, punts, alreadyCompleted = false, newBadges = []) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const xpTextHtml = punts > 0
        ? `<p class="text-xs text-amber-300 font-bold mb-3">+${punts} punts XP sumats al teu casiller!</p>`
        : `<p class="text-xs text-cyan-300 font-semibold mb-3">Rècord actualitzat! (Els punts XP d'esta lliçó ja els havies guanyat — segueix entrenant velocitat i precisió!)</p>`;

    const newBadgesHtml = (Array.isArray(newBadges) && newBadges.length > 0) ? `
        <div class="p-3 rounded-2xl bg-amber-950/40 border border-amber-400/60 mb-4 text-left space-y-1.5">
            <span class="text-[10px] font-black uppercase tracking-wider text-amber-300 block">🏅 Noves Insígnies Desbloquejades!</span>
            ${newBadges.map(b => `
                <div class="flex items-center justify-between gap-2 text-xs font-extrabold text-white">
                    <span>✨ ${b.nom}</span>
                    <span class="text-amber-300">${b.punts > 0 ? `+${b.punts} XP` : ''}${b.monedes > 0 ? ` 🪙+${b.monedes}` : ''}</span>
                </div>
            `).join('')}
        </div>
    ` : '';

    container.innerHTML = `
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-amber-500/60 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative text-slate-100">
                <div class="w-16 h-16 mx-auto mb-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/30">
                    🏆
                </div>
                <h3 class="text-xl font-black text-white">Lliçó ${activeLessonIndex + 1} Completada!</h3>
                <p class="text-[11px] text-slate-400 mt-0.5">Totes les fases superades amb èxit</p>
                <div class="grid grid-cols-2 gap-2 my-4">
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-cyan-400">${ppm}</span>
                        <span class="block text-[10px] text-slate-400">PPM Mitjans</span>
                    </div>
                    <div class="p-3 bg-slate-800/80 rounded-xl">
                        <span class="text-lg font-black text-emerald-400">${precisio}%</span>
                        <span class="block text-[10px] text-slate-400">Precisió Global</span>
                    </div>
                </div>
                ${xpTextHtml}
                ${newBadgesHtml}
                <div class="flex flex-col gap-2">
                    <button id="modal-next-meca" class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs py-3 rounded-xl shadow-lg transition cursor-pointer">
                        Següent Lliçó ➔
                    </button>
                    <button id="modal-view-meca-rank" class="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2.5 rounded-xl border border-slate-700 transition cursor-pointer">
                        🏆 Veure Classificació de Mecanografia
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('modal-next-meca')?.addEventListener('click', () => {
        container.innerHTML = '';
        advanceToNextLesson();
        renderMecanografia();
    });

    document.getElementById('modal-view-meca-rank')?.addEventListener('click', () => {
        container.innerHTML = '';
        advanceToNextLesson();
        activeMecaTab = 'ranquing';
        renderMecanografia();
        triggerMecaRankingRefresh(true);
    });
}

function advanceToNextLesson() {
    const maxUnlocked = state.getMecaMaxUnlockedLevel();
    if (activeLessonIndex + 1 < maxUnlocked && activeLessonIndex + 1 < MECANOGRAFIA_LESSONS.length) {
        activeLessonIndex++;
    }
    const nextLesson = MECANOGRAFIA_LESSONS[activeLessonIndex] || MECANOGRAFIA_LESSONS[0];
    activeStageIndex = 0;
    stageMetrics = [];
    activeBlocFilter = nextLesson.bloc || 1;
    targetText = nextLesson.textos[0];
    currentInput = '';
    startTime = null;
    errorCount = 0;
    isFinished = false;
}

// Escapament segur de caràcters mantenint espais normals per a trencar línies
function escapeChar(char) {
    if (char === ' ') return ' ';
    return char.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[m]);
}

    // -------------------------------------------------------------
    // 7.6 RANQUING
    // -------------------------------------------------------------
// Classificació i Rànquing de l'alumnat

let activeFilter = null; // S'inicialitza automàticament a la classe de l'alumne o primera classe del docent
let ranquingFilterOwnerKey = null;

function ensureDefaultRanquingFilter(student, isTeacher, teacherClasses) {
    const ownerKey = (state.previewStudent?.id || student?.id || state.currentTeacher?.id || 'anon') + '_' + (isTeacher && !state.previewStudent ? 'T' : 'S');
    if (ranquingFilterOwnerKey !== ownerKey || !activeFilter) {
        ranquingFilterOwnerKey = ownerKey;
        if (student) {
            activeFilter = 'classe'; // Per defecte la seua classe (BCE o FG)
        } else if (isTeacher && teacherClasses.length > 0) {
            activeFilter = 'classe_' + teacherClasses[0].id; // Per defecte la primera classe del professor
        } else {
            activeFilter = 'global';
        }
    }
}

function triggerRanquingRefresh(force = false) {
    state.refreshStudentsFromCloud(force).then(changed => {
        if (changed && state.currentView === 'ranquing') {
            renderRanquing();
        }
    });
}

function renderRanquing() {
    const main = document.getElementById('main-content');
    if (!main) return;

    const student = state.currentStudent;
    const isTeacher = state.isTeacherMode && !state.previewStudent;
    const teacherClasses = isTeacher ? state.getTeacherClasses() : [];
    ensureDefaultRanquingFilter(student, isTeacher, teacherClasses);
    const allStudents = [...state.students];

    // Ordenar per punts descendents
    allStudents.sort((a, b) => (b.punts || 0) - (a.punts || 0));

    // Aplicar filtres
    let filteredList = allStudents;
    if (activeFilter === 'classe' && student) {
        filteredList = allStudents.filter(s => s.classeId === student.classeId);
    } else if (activeFilter === 'grup' && student && student.grupId) {
        filteredList = allStudents.filter(s => s.grupId === student.grupId);
    } else if (isTeacher && activeFilter.startsWith('classe_')) {
        const targetClasse = activeFilter.replace('classe_', '');
        filteredList = allStudents.filter(s => s.classeId === targetClasse);
    }

    // Top 3 per al podi
    const top1 = filteredList[0] || null;
    const top2 = filteredList[1] || null;
    const top3 = filteredList[2] || null;

    // Generar files de la taula
    const rowsHtml = filteredList.length === 0 ? `
        <tr>
            <td colspan="5" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">🏆</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha cap alumne registrat en este filtre.</p>
                <p class="text-xs text-slate-500 mt-1">Quan els alumnes entren amb el seu NIA i contrasenya, apareixeran ací ordenats per XP.</p>
            </td>
        </tr>
    ` : filteredList.map((s, idx) => {
        const isCurrent = student && s.id === student.id;
        const avatarObj = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const pos = idx + 1;
        const sLvl = getLevelForXP(s.punts || 0);
        const allBadgesCatalog = [...INSIGNIES, ...NIVELLS.map(n => ({ id: n.codi, nom: n.nom, imatge: n.imatge }))];
        const sForced = state.getActiveForcedPenaltyBadge(s);
        const sDestacada = sForced
            ? sForced.badge
            : (s.insigniaDestacada ? allBadgesCatalog.find(b => b.id === s.insigniaDestacada) : null);
        const isSForced = !!sForced;

        let medal = `#${pos}`;
        if (pos === 1) medal = '🥇';
        else if (pos === 2) medal = '🥈';
        else if (pos === 3) medal = '🥉';

        // Resolució de noms:
        // En mode professor/admin es prioritza el Nom Real complet. En mode alumne, l'àlies públic (o nom real si encara no té àlies).
        const primaryName = isTeacher
            ? (s.nomReal || s.alies || `Alumne ${s.nia || ''}`)
            : (s.alies || s.nomReal || `Alumne ${s.nia || ''}`);

        const aliasSubtext = (isTeacher && s.nomReal && s.alies)
            ? `<span class="text-[10px] text-purple-300 font-semibold">Àlies públic: «${s.alies}»</span>`
            : (isTeacher && !s.alies ? `<span class="text-[10px] text-amber-400/90 italic">Sense àlies (pendent de primer accés)</span>` : '');

        const sVipPill = state.renderVipTitlePillHtml(s, false);

        return `
            <tr class="border-b border-slate-800/80 transition-colors ${isCurrent ? 'bg-blue-950/40 text-blue-200 font-extrabold border-l-4 border-l-blue-500' : 'hover:bg-slate-800/40 text-slate-300'}">
                <td class="px-4 py-3.5 text-center text-sm font-black whitespace-nowrap">
                    ${medal}
                </td>
                <td class="px-4 py-3.5 flex items-center gap-2.5">
                    <span class="text-2xl">${avatarObj.icon}</span>
                    <div class="flex flex-col text-left">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="text-sm font-bold text-white">${primaryName}</span>
                            ${sVipPill}
                            ${isCurrent ? '<span class="text-[9px] bg-blue-600 text-white px-1.5 py-0.2 rounded-full font-black">Tu</span>' : ''}
                            ${isTeacher && s.nia ? `<span class="text-[9px] font-mono text-cyan-300 bg-cyan-950/70 border border-cyan-800/60 px-1.5 py-0.2 rounded font-bold">NIA: ${s.nia}</span>` : ''}
                            <span class="text-[9px] font-black px-1.5 py-0.2 rounded ${sLvl.colorBadge} border border-slate-700" title="${sLvl.nom}">
                                ${sLvl.codi}
                            </span>
                            ${sDestacada ? `
                                <span class="inline-flex items-center gap-1 px-1.5 py-0.2 rounded ${isSForced ? 'bg-rose-950/90 border border-rose-500/80 text-rose-200' : 'bg-amber-950/60 border border-amber-500/40 text-amber-300'} text-[10px] font-black" title="${isSForced ? `⚠️ Sanció activa: ${sDestacada.nom} (${sForced.textDurada})` : `Insígnia destacada: ${sDestacada.nom}`}">
                                    <img src="${sDestacada.imatge}" alt="${sDestacada.nom}" class="w-4 h-4 object-contain rounded" />
                                    <span class="hidden sm:inline">${sDestacada.nom}</span>
                                    <span>${isSForced ? '⚠️' : '⭐'}</span>
                                </span>
                            ` : ''}
                        </div>
                        <div class="flex items-center gap-2 mt-0.5">
                            ${aliasSubtext}
                            <span class="text-[10px] text-slate-400 sm:hidden">
                                ${s.grupId || s.classeId}
                            </span>
                        </div>
                    </div>
                </td>
                <td class="px-4 py-3.5 text-xs text-slate-400 hidden sm:table-cell">
                    ${s.grupId ? `1r ${s.grupId.replace('1', '')}` : s.classeId}
                </td>
                <td class="px-4 py-3.5 text-xs text-slate-400 hidden md:table-cell">
                    Classe ${s.classeId}
                </td>
                <td class="px-4 py-3.5 text-right font-black text-amber-400 text-sm sm:text-base">
                    ${s.punts || 0} <span class="text-xs font-semibold text-slate-500">XP</span>
                </td>
            </tr>
        `;
    }).join('');

    let filterButtonsHtml = '';

    if (student) {
        filterButtonsHtml += `
            <button type="button" data-filter="classe" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'classe' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                🏫 La meua Classe (${student.classeId})
            </button>
            <button type="button" data-filter="grup" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'grup' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                👥 El meu Grup (${student.grupId || student.classeId})
            </button>
        `;
    } else if (isTeacher && teacherClasses.length > 0) {
        teacherClasses.forEach(c => {
            const isSel = activeFilter === 'classe_' + c.id;
            filterButtonsHtml += `
                <button type="button" data-filter="classe_${c.id}" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${isSel ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
                    🏫 Classe ${c.id} (${c.nom || c.id})
                </button>
            `;
        });
    }

    filterButtonsHtml += `
        <button type="button" data-filter="global" class="btn-filter-rank px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${activeFilter === 'global' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'}">
            🌍 Global 1r d'ESO
        </button>
    `;

    const heroSubtitle = isTeacher
        ? `<p class="text-xs sm:text-sm text-purple-200 mt-2 max-w-lg mx-auto"><strong>Mode Professorat:</strong> Visualitzant els noms reals oficials de l'alumnat, àlies i NIA per al seguiment docent.</p>`
        : `<p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-lg mx-auto">Comprova com va la teua classe i el teu grup. Supera reptes i practica mecanografia per a pujar al podi!</p>`;

    main.innerHTML = `
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
            <!-- Barra superior -->
            <div class="flex items-center justify-between gap-4 mb-6">
                <button type="button" id="btn-back-dashboard" class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 rounded-xl border border-slate-700 transition cursor-pointer">
                    ← Arrere
                </button>
                <button type="button" id="btn-refresh-ranquing" class="flex items-center gap-1.5 text-xs font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 px-3 py-2 rounded-xl border border-cyan-700/60 transition cursor-pointer" title="Actualitzar puntuacions des del servidor">
                    🔄 Actualitzar
                </button>
            </div>

            <!-- Hero Rànquing -->
            <div class="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-900/50 rounded-3xl p-6 sm:p-8 mb-8 shadow-xl text-center">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/40 text-indigo-300 text-xs font-bold mb-2">
                    🏆 Tauler d'Honor de 1r d'ESO
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    Classificació de Punts XP
                </h1>
                ${heroSubtitle}

                <!-- Selectors de filtre -->
                <div class="flex flex-wrap items-center justify-center gap-2 mt-6">
                    ${filterButtonsHtml}
                </div>
            </div>

            <!-- Podi dels 3 millors -->
            ${top1 ? `
                <div class="grid grid-cols-3 gap-2.5 sm:gap-5 max-w-2xl mx-auto mb-8 items-end">
                    <!-- Segon lloc -->
                    ${top2 ? renderPodiumCard(top2, 2, '🥈', 'min-h-[160px] sm:min-h-[180px] bg-slate-800/80 border-slate-700', isTeacher) : '<div></div>'}
                    
                    <!-- Primer lloc -->
                    ${renderPodiumCard(top1, 1, '🥇', 'min-h-[185px] sm:min-h-[210px] bg-gradient-to-t from-amber-950/70 to-amber-900/50 border-2 border-amber-400 shadow-xl shadow-amber-500/20', isTeacher)}
                    
                    <!-- Tercer lloc -->
                    ${top3 ? renderPodiumCard(top3, 3, '🥉', 'min-h-[150px] sm:min-h-[170px] bg-slate-800/70 border-slate-700', isTeacher) : '<div></div>'}
                </div>
            ` : ''}

            <!-- Taula de classificació -->
            <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                                <th class="px-4 py-3 text-center w-16">Pos</th>
                                <th class="px-4 py-3">${isTeacher ? 'Alumne (Nom Real / Àlies)' : 'Alumne (Àlies)'}</th>
                                <th class="px-4 py-3 hidden sm:table-cell">Grup</th>
                                <th class="px-4 py-3 hidden md:table-cell">Classe</th>
                                <th class="px-4 py-3 text-right">Punts XP</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-back-dashboard')?.addEventListener('click', () => {
        sound.playClick();
        state.goBack();
    });

    document.getElementById('btn-refresh-ranquing')?.addEventListener('click', () => {
        sound.playClick();
        triggerRanquingRefresh(true);
    });

    document.querySelectorAll('.btn-filter-rank').forEach(btn => {
        btn.addEventListener('click', () => {
            activeFilter = btn.getAttribute('data-filter');
            sound.playClick();
            renderRanquing();
        });
    });

    // Sincronització automàtica en segon pla en obrir el rànquing
    triggerRanquingRefresh(false);
}

function renderPodiumCard(st, pos, medal, classes, isTeacher = false) {
    const avatarObj = AVATARS.find(a => a.id === st.avatar) || AVATARS[0];
    const sLvl = getLevelForXP(st.punts || 0);
    const displayName = isTeacher
        ? (st.nomReal || st.alies || `Alumne ${st.nia || ''}`)
        : (st.alies || st.nomReal || `Alumne ${st.nia || ''}`);
    const aliasInfo = (isTeacher && st.nomReal && st.alies)
        ? `<span class="text-[10px] text-purple-300 font-semibold block truncate max-w-full">«${st.alies}»</span>`
        : (isTeacher && !st.alies ? `<span class="text-[9px] text-amber-400/90 font-medium italic block truncate max-w-full">Pendent d'àlies</span>` : '');

    const vipPillPodium = state.renderVipTitlePillHtml(st, true);

    return `
        <div class="flex flex-col items-center justify-between p-3 sm:p-4 rounded-2xl border text-center shadow-lg transition-transform hover:scale-[1.02] ${classes}">
            <div class="flex flex-col items-center w-full">
                <span class="text-2xl sm:text-3xl filter drop-shadow">${medal}</span>
                <span class="text-3xl sm:text-4xl my-1.5 filter drop-shadow">${avatarObj.icon}</span>
                <span class="text-xs sm:text-sm font-extrabold text-white truncate max-w-full px-1" title="${displayName}">
                    ${displayName}
                </span>
                ${vipPillPodium ? `<div class="mt-0.5 max-w-full">${vipPillPodium}</div>` : ''}
                ${aliasInfo}
                <span class="text-[10px] font-bold text-slate-400 mt-0.5">
                    ${st.grupId || st.classeId} • Nivell ${sLvl.codi}
                </span>
            </div>
            <div class="mt-2 pt-2 border-t border-white/10 w-full">
                <span class="text-xs sm:text-sm font-black text-amber-400">
                    ⚡ ${st.punts || 0} XP
                </span>
            </div>
        </div>
    `;
}

    // -------------------------------------------------------------
    // 7.7 ADMIN
    // -------------------------------------------------------------
// Panell de Control del Professorat (Avaluació, Obertura de Reptes i Exportació)

let activeAdminTab = 'control'; // 'control', 'matriu', 'notes', 'compres', 'supabase', 'usuaris', 'insignies'
let selectedClasseForControl = null;
let selectedClasseForNotes = null;
let selectedGrupForNotes = 'TOTS';
let selectedClasseForMatriu = null;
let selectedGrupForMatriu = 'TOTS';
let selectedClasseForCompres = 'TOTES_MEUES';
let selectedEstatForCompres = 'TOTS';
let selectedClasseForInsignies = null;
let selectedGrupForInsignies = 'TOTS';
let matriuSearchQuery = '';
let matriuSortOrder = 'cognom_asc'; // Per defecte ordenat per cognom (A-Z)
let showConfigPassadesModal = false;
let searchQueryNotes = '';
let insigniaSearchQuery = '';
let insigniaFilterCat = 'ALL';

if (typeof window !== 'undefined' && !window._adminTabListenerAttached) {
    window._adminTabListenerAttached = true;
    window.addEventListener('open-admin-tab', (e) => {
        if (e.detail && e.detail.tab) {
            activeAdminTab = e.detail.tab;
        }
        if (state.isTeacherMode && !state.previewStudent) {
            if (state.currentView === 'admin') {
                renderAdmin();
            } else {
                state.setView('admin');
            }
        }
    });
}

function renderAdmin() {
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

    // Si no és l'administrador i s'intentava entrar a supabase, o si era la pestanya retirada de respostes, redirigir a control
    if ((activeAdminTab === 'supabase' && !isAdmin) || activeAdminTab === 'respostes') {
        activeAdminTab = 'control';
    }

    // Validar seleccions (per defecte sempre filtrat per la primera classe del professor)
    if (!selectedClasseForControl || (!teacherClassIds.includes(selectedClasseForControl) && selectedClasseForControl !== 'TOTES_MEUES')) {
        selectedClasseForControl = teacherClassIds[0] || 'BCE';
    }
    if (!selectedClasseForNotes || (!teacherClassIds.includes(selectedClasseForNotes) && selectedClasseForNotes !== 'TOTES_MEUES')) {
        selectedClasseForNotes = teacherClassIds[0] || 'BCE';
    }
    if (!selectedClasseForMatriu || (!teacherClassIds.includes(selectedClasseForMatriu) && selectedClasseForMatriu !== 'TOTES_MEUES')) {
        selectedClasseForMatriu = teacherClassIds[0] || 'BCE';
    }
    if (!selectedClasseForInsignies || (!teacherClassIds.includes(selectedClasseForInsignies) && selectedClasseForInsignies !== 'TOTES_MEUES')) {
        selectedClasseForInsignies = teacherClassIds[0] || 'BCE';
    }

    // Comptador de compres pendents a la Tenda per a les classes del docent
    const teacherStudentIds = new Set(state.students.filter(s => teacherClassIds.includes(s.classeId)).map(s => s.id));
    const pendingPurchasesCount = (state.beneficisAdquirits || []).filter(p =>
        p.estat === 'sol_licitat' && teacherStudentIds.has(p.alumne_id)
    ).length;

    const navTabsHtml = `
        <div class="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-3">
            <button data-tab="control" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'control' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🎛️ Control d'Aula (Obrir/Tancar)
            </button>
            <button data-tab="matriu" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'matriu' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📋 Matriu de Tasques (28)
            </button>
            <button data-tab="notes" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'notes' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                📊 Qualificacions i CSV
            </button>
            <button data-tab="compres" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-1.5 ${activeAdminTab === 'compres' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                <span>🛍️ Compres Tenda</span>
                ${pendingPurchasesCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-black ${activeAdminTab === 'compres' ? 'bg-slate-950 text-amber-300' : 'bg-amber-400 text-slate-950 animate-pulse'}">${pendingPurchasesCount}</span>` : ''}
            </button>
            <button data-tab="usuaris" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'usuaris' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🔐 Usuaris i Accés
            </button>
            <button data-tab="insignies" class="btn-admin-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${activeAdminTab === 'insignies' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                🏅 Catàleg d'Insígnies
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
    } else if (activeAdminTab === 'matriu') {
        contentHtml = renderMatriuTab();
    } else if (activeAdminTab === 'notes') {
        contentHtml = renderNotesTab();
    } else if (activeAdminTab === 'compres') {
        contentHtml = renderCompresTab();
    } else if (activeAdminTab === 'usuaris') {
        contentHtml = renderUsuarisTab();
    } else if (activeAdminTab === 'insignies') {
        contentHtml = renderInsigniesTab();
    } else if (activeAdminTab === 'supabase') {
        contentHtml = renderSupabaseTab();
    }

    // Llista d'alumnes per a la previsualització ràpida (ordenada per cognoms)
    const previewStudents = state.students.filter(s => teacherClassIds.includes(s.classeId));
    previewStudents.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));
    const previewOptionsHtml = previewStudents.map(s => `
        <option value="${s.id}">${getSortableSurname(s)} (${s.classeId} - ${s.grupId})</option>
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
    const isAllClasses = selectedClasseForControl === 'TOTES_MEUES';
    const config = !isAllClasses
        ? (state.classConfig[selectedClasseForControl] || { reptesOberts: [] })
        : { reptesOberts: [] };

    // Selector de classe (només les classes del professor actual + Totes les meues classes)
    const classButtons = [
        ...teacherClasses.map(c => `
            <button data-sel-classe="${c.id}" class="btn-sel-control-classe px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${c.id === selectedClasseForControl ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                ${c.nom} (${c.id})
            </button>
        `),
        ...(teacherClasses.length > 1 ? [`
            <button data-sel-classe="TOTES_MEUES" class="btn-sel-control-classe px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${isAllClasses ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                👥 Totes les meues classes (${teacherClasses.map(c => c.id).join(' + ')})
            </button>
        `] : [])
    ].join('');

    // Llistat de tots els reptes amb interruptor
    let reptesTogglesHtml = '';
    BLOCS.forEach(bloc => {
        const toggles = bloc.reptes.map(r => {
            const isOpen = isAllClasses
                ? teacherClasses.every(c => (state.classConfig[c.id]?.reptesOberts || []).includes(r.id))
                : config.reptesOberts.includes(r.id);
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

    const currentMecaLevel = state.getClassMecaMaxLevel(selectedClasseForControl);
    const isMecaMixed = isAllClasses && state.isMecaLevelMixedForTeacher();
    const mecaTargetLabel = isAllClasses
        ? `Totes les meues classes (${teacherClasses.map(c => c.id).join(' + ')})`
        : `Classe ${selectedClasseForControl}`;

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
                            <span>⌨️</span> Gimnàs de Mecanografia: Desbloqueig de Lliçons (5 Blocs)
                        </h4>
                        <p class="text-xs text-slate-400 mt-0.5">Aplicant a: <strong class="text-purple-300">${mecaTargetLabel}</strong>. Controla quantes lliçons estan obertes (de 0 = Tancat fins a 25).</p>
                    </div>
                    <div class="flex items-center gap-2 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shadow-inner">
                        <span class="text-xs text-slate-400 font-semibold">Obertes actualment:</span>
                        <span class="text-sm font-black ${isMecaMixed ? 'text-cyan-300' : (currentMecaLevel === 0 ? 'text-rose-400' : 'text-amber-400')}">
                            ${isMecaMixed
                                ? `⚙️ Mixt (${teacherClasses.map(c => `${c.id}:${state.getClassMecaMaxLevel(c.id)}`).join(' · ')})`
                                : (currentMecaLevel === 0 ? '🔒 Totes Tancades (0 de 25)' : `Lliçons 1 a ${currentMecaLevel} (de 25)`)}
                        </span>
                    </div>
                </div>

                <!-- Botons ràpids en 5 blocs de 5 (estil AgileFingers) -->
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-3">
                    <button type="button" data-meca-set="0" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 0 ? 'bg-rose-950/70 border-rose-400 text-rose-200 ring-2 ring-rose-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🔒 Tancat (0)</span>
                            <span class="text-[10px] text-slate-400">Sense accés</span>
                        </div>
                        ${currentMecaLevel === 0 ? '<span class="text-rose-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="5" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 5 ? 'bg-amber-950/70 border-amber-400 text-amber-200 ring-2 ring-amber-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🖐️ Bloc 1 (1–5)</span>
                            <span class="text-[10px] text-slate-400">Fila Guia</span>
                        </div>
                        ${currentMecaLevel === 5 ? '<span class="text-amber-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="10" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 10 ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⬆️ Bloc 2 (1–10)</span>
                            <span class="text-[10px] text-slate-400">Fila Superior</span>
                        </div>
                        ${currentMecaLevel === 10 ? '<span class="text-cyan-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="15" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 15 ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⬇️ Bloc 3 (1–15)</span>
                            <span class="text-[10px] text-slate-400">Fila Inf. (Bronze)</span>
                        </div>
                        ${currentMecaLevel === 15 ? '<span class="text-emerald-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="20" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 20 ? 'bg-purple-950/70 border-purple-400 text-purple-200 ring-2 ring-purple-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">⚡ Bloc 4 (1–20)</span>
                            <span class="text-[10px] text-slate-400">Tècnic (Plata)</span>
                        </div>
                        ${currentMecaLevel === 20 ? '<span class="text-purple-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
                    </button>
                    <button type="button" data-meca-set="25" class="btn-set-meca-level p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${currentMecaLevel === 25 ? 'bg-yellow-950/70 border-yellow-400 text-yellow-200 ring-2 ring-yellow-400/50' : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'}">
                        <div>
                            <span class="text-xs font-black block">🏆 Tots (1–25)</span>
                            <span class="text-[10px] text-slate-400">Or (+1 🪙)</span>
                        </div>
                        ${currentMecaLevel === 25 ? '<span class="text-yellow-400 font-bold text-[10px] mt-1">✓ Actiu</span>' : ''}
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

            <!-- Control d'Obertura de la Tenda de CiberCoins -->
            <div class="mt-8 pt-6 border-t border-slate-800">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-950/70 border border-amber-500/30">
                    <div>
                        <h4 class="text-base font-black text-white flex items-center gap-2">
                            <span>🛍️</span> Tenda de Recompenses (CiberCoins)
                        </h4>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Aplicant a: <strong class="text-amber-300">${mecaTargetLabel}</strong>. Quan està oberta, l'alumnat pot bescanviar les seues monedes pels 16 privilegis.
                        </p>
                    </div>
                    <button type="button" id="btn-toggle-botiga-oberta" class="px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer whitespace-nowrap ${state.isBotigaOberta(selectedClasseForControl) ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/40' : 'bg-rose-950/80 hover:bg-rose-900/80 border border-rose-700 text-rose-300'}">
                        ${state.isBotigaOberta(selectedClasseForControl) ? '🛍️ Tenda Oberta (Activa)' : '🔒 Tenda Tancada (Pausada)'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderMatriuTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();

    // 1. Filtrar alumnes de les classes assignades al docent
    let list = state.students.filter(s => teacherClassIds.includes(s.classeId));

    // 2. Filtre per classe
    if (selectedClasseForMatriu !== 'TOTES_MEUES') {
        list = list.filter(s => s.classeId === selectedClasseForMatriu);
    }

    // 3. Obtenir grups disponibles per al filtre
    const availableGrups = [...new Set(list.map(s => s.grupId).filter(Boolean))].sort();
    if (selectedGrupForMatriu !== 'TOTS') {
        list = list.filter(s => s.grupId === selectedGrupForMatriu);
    }

    // 4. Cerca per text (Nom, NIA o Àlies)
    if (matriuSearchQuery.trim()) {
        const q = matriuSearchQuery.trim().toLowerCase();
        list = list.filter(s => 
            (s.nomReal || '').toLowerCase().includes(q) ||
            (s.alies || '').toLowerCase().includes(q) ||
            (s.nia || '').toLowerCase().includes(q)
        );
    }

    // 5. Càlcul de tasques per a cada alumne (Superada ✓, No superada / passada ✗, Pendent / futura)
    const activeClasseTarget = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
    const studentRows = list.map(student => {
        const badges = state.getStudentBadges(student.id);
        const tasks = CURRICULAR_TASKS.map(t => {
            const isDone = badges.includes(t.id);
            const isPast = state.isTascaPassada(t.id, student.classeId);
            let status = 'pending';
            if (isDone) status = 'done';
            else if (isPast) status = 'failed';
            return {
                ...t,
                isDone,
                isPast,
                status
            };
        });
        const doneCount = tasks.filter(t => t.status === 'done').length;
        const failedCount = tasks.filter(t => t.status === 'failed').length;
        const pendingCount = tasks.filter(t => t.status === 'pending').length;
        const totalCount = CURRICULAR_TASKS.length; // 28
        const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
        return {
            student,
            tasks,
            doneCount,
            failedCount,
            pendingCount,
            totalCount,
            pct
        };
    });

    // 6. Ordenació (Per defecte: Per Cognom A-Z)
    if (matriuSortOrder === 'cognom_asc') {
        studentRows.sort((a, b) => {
            const surA = getSortableSurname(a.student);
            const surB = getSortableSurname(b.student);
            return surA.localeCompare(surB, 'ca', { sensitivity: 'base' }) || (a.student.nomReal || '').localeCompare(b.student.nomReal || '');
        });
    } else if (matriuSortOrder === 'nom_asc') {
        studentRows.sort((a, b) => (a.student.nomReal || a.student.alies || '').localeCompare(b.student.nomReal || b.student.alies || '', 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'pct_desc') {
        studentRows.sort((a, b) => b.pct - a.pct || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'pct_asc') {
        studentRows.sort((a, b) => a.pct - b.pct || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    } else if (matriuSortOrder === 'grup_asc') {
        studentRows.sort((a, b) => (a.student.grupId || '').localeCompare(b.student.grupId || '') || getSortableSurname(a.student).localeCompare(getSortableSurname(b.student), 'ca', { sensitivity: 'base' }));
    }

    // Estadístiques resum
    const totalCount = studentRows.length;
    const avgPct = totalCount > 0 ? Math.round(studentRows.reduce((acc, r) => acc + r.pct, 0) / totalCount) : 0;
    const completedAllCount = studentRows.filter(r => r.doneCount === r.totalCount).length;

    // Nombre de tasques passades
    const passedTasksCount = CURRICULAR_TASKS.filter(t => state.isTascaPassada(t.id, activeClasseTarget)).length;

    // Selector de classes (classes individuals primer, Totes al final)
    const classButtons = [
        ...teacherClasses,
        ...(teacherClasses.length > 1 ? [{ id: 'TOTES_MEUES', nom: 'Totes les meues classes' }] : [])
    ].map(c => `
        <button data-matriu-classe="${c.id}" class="btn-sel-matriu-classe px-3.5 py-1.5 rounded-xl text-xs font-black transition ${c.id === selectedClasseForMatriu ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
            ${c.nom}
        </button>
    `).join('');

    // Selector de grups
    const grupButtons = [
        'TOTS',
        ...availableGrups
    ].map(g => `
        <button data-matriu-grup="${g}" class="btn-sel-matriu-grup px-2.5 py-1 rounded-lg text-xs font-bold transition ${g === selectedGrupForMatriu ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
            ${g === 'TOTS' ? 'Tots els Grups' : `Grup ${g}`}
        </button>
    `).join('');

    // Panell de configuració de tasques passades
    const configPassadesHtml = showConfigPassadesModal ? `
        <div class="p-5 rounded-3xl bg-amber-950/40 border border-amber-600/50 shadow-2xl space-y-4 animate-fade-in">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-amber-800/60">
                <div>
                    <div class="flex items-center gap-2">
                        <span class="text-xl">⚙️</span>
                        <h4 class="text-base font-black text-amber-200">
                            Configuració de Tasques Passades / Vençudes a Aules
                        </h4>
                        <span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-900/80 text-amber-300 border border-amber-500/50">
                            ${passedTasksCount} de 28 passades
                        </span>
                    </div>
                    <p class="text-xs text-amber-300/80 mt-1">
                        Les tasques passades que un alumne <strong>no haja aconseguit</strong> apareixeran en <strong>roig (✗)</strong> tant a la matriu com al seu panell d'inici. Les pendents continuaran en blau. Clica qualsevol casella per alternar-la:
                    </p>
                </div>
                <button id="btn-close-config-passades" class="text-xs text-amber-300 hover:text-white bg-amber-900/60 hover:bg-amber-800 px-3 py-1.5 rounded-xl border border-amber-600/60 font-bold transition">
                    ✕ Tancar
                </button>
            </div>

            <!-- Botons ràpids per blocs -->
            <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="text-slate-400 font-bold mr-1">Accions ràpides:</span>
                <button data-quick-bloc="B1_AULES" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Bloc 1 Aules (12 tasques)
                </button>
                <button data-quick-bloc="B1_TOT" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Tot Bloc 1 (+ Tour i Escape)
                </button>
                <button data-quick-bloc="B2" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition">
                    ✓ Tot Bloc 2 (7)
                </button>
                <button data-quick-bloc="RESET_B1" class="btn-quick-passada px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold transition">
                    ↺ Per defecte (Només Aules B1)
                </button>
            </div>

            <!-- Graella de les 28 tasques individuals -->
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 pt-2">
                ${CURRICULAR_TASKS.map(t => {
                    const isPast = state.isTascaPassada(t.id, activeClasseTarget);
                    return `
                        <button 
                            data-toggle-task-id="${t.id}"
                            class="btn-toggle-task-passada p-2 rounded-xl border text-left transition flex items-center justify-between text-xs cursor-pointer ${isPast ? 'bg-amber-950/80 border-amber-500/80 text-amber-200 shadow-sm' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'}"
                            title="${t.nom} (${t.bloc} • ${t.xp} XP) - Clic per a alternar estat"
                        >
                            <span class="truncate font-bold">${t.nom.split(' - ')[0] || t.id}</span>
                            <span class="font-mono text-[9px] ml-1 px-1.5 py-0.2 rounded ${isPast ? 'bg-amber-900 text-amber-300 font-black' : 'bg-slate-800 text-slate-500'}">
                                ${isPast ? 'Passada' : 'Futura'}
                            </span>
                        </button>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    return `
        <div class="space-y-6 animate-fade-in">
            <!-- Capçalera i Estadístiques -->
            <div class="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 text-xs font-black mb-2 border border-purple-500/40">
                        <span>📋</span> Matriu d'Aula Oficial • Seguiment Aules
                    </div>
                    <h3 class="text-xl sm:text-2xl font-black text-white">
                        Panell de Progrés de Tasques Curriculars (28 Tasques)
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                        Vista global estil Moodle/Aules. Caselles verdes (<strong class="text-emerald-400">✓</strong>): tasques superades; caselles roges (<strong class="text-rose-400">✗</strong>): tasques passades no superades; caselles blaves: tasques pendents.
                    </p>
                </div>

                <!-- Mètriques ràpides -->
                <div class="grid grid-cols-3 gap-3 w-full lg:w-auto">
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">Alumnat</span>
                        <span class="text-xl font-black text-white">${totalCount}</span>
                    </div>
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">Mitjana</span>
                        <span class="text-xl font-black ${avgPct >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${avgPct}%</span>
                    </div>
                    <div class="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center min-w-[90px]">
                        <span class="text-xs text-slate-400 font-bold block">100% Fet</span>
                        <span class="text-xl font-black text-cyan-300">${completedAllCount}</span>
                    </div>
                </div>
            </div>

            <!-- Filtres, Cerca i Configuració de Tasques Passades -->
            <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div class="flex items-center gap-1.5 flex-wrap">
                        ${classButtons}
                    </div>
                    <div class="flex items-center gap-1 flex-wrap border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3">
                        ${grupButtons}
                    </div>
                </div>

                <div class="flex items-center gap-2.5 flex-wrap justify-end">
                    <!-- Botó d'actualització en directe des de Supabase -->
                    <button type="button" id="btn-refresh-admin-matriu" class="px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 whitespace-nowrap bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 cursor-pointer" title="Refrescar dades d'alumnes, onboarding i tasques des del servidor">
                        <span>🔄</span> Actualitzar
                    </button>

                    <!-- Botó per a obrir configurador de tasques passades -->
                    <button id="btn-toggle-config-passades" class="px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 whitespace-nowrap ${showConfigPassadesModal ? 'bg-amber-600 text-white shadow-md' : 'bg-slate-800 text-amber-300 hover:bg-slate-700 border border-amber-500/40'}" title="Configura quines tasques s'han impartit ja a classe i han de mostrar roig (✗) si no s'han aconseguit">
                        <span>⚙️</span> Tasques Passades (${passedTasksCount}/28)
                    </button>

                    <!-- Cercador -->
                    <div class="relative flex-1 sm:w-52">
                        <input id="input-search-matriu" type="text" value="${matriuSearchQuery}" placeholder="Cerca alumne o NIA..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 pl-8" />
                        <span class="absolute left-2.5 top-2 text-slate-500 text-xs">🔍</span>
                    </div>

                    <!-- Ordenació: Per defecte per cognom (A-Z) -->
                    <select id="select-matriu-sort" class="bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-300 focus:outline-none focus:border-purple-500">
                        <option value="cognom_asc" ${matriuSortOrder === 'cognom_asc' ? 'selected' : ''}>Per Cognom (A-Z) [Per defecte]</option>
                        <option value="nom_asc" ${matriuSortOrder === 'nom_asc' ? 'selected' : ''}>Per Nom de pila (A-Z)</option>
                        <option value="pct_desc" ${matriuSortOrder === 'pct_desc' ? 'selected' : ''}>Més completats primer</option>
                        <option value="pct_asc" ${matriuSortOrder === 'pct_asc' ? 'selected' : ''}>Més pendents primer</option>
                        <option value="grup_asc" ${matriuSortOrder === 'grup_asc' ? 'selected' : ''}>Per Grup</option>
                    </select>
                </div>
            </div>

            ${configPassadesHtml}

            <!-- Capçalera Guia dels Blocs sobre la Matriu -->
            <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 overflow-x-auto scrollbar-thin">
                <div class="min-w-[850px] flex items-center justify-between text-xs font-black text-slate-400 mb-2 pb-2 border-b border-slate-800">
                    <div class="w-64 shrink-0 flex items-center gap-1">
                        <span>Alumne / Cognoms (A-Z)</span>
                    </div>
                    <div class="flex-1 flex items-center gap-1 px-2">
                        <span class="text-center px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800" style="width: calc(14 * 100% / 28)">Bloc 1: Identitat (14 tasques)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800" style="width: calc(7 * 100% / 28)">Bloc 2: Dispositius (7)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800" style="width: calc(4 * 100% / 28)">B3: Cerca (4)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800" style="width: calc(2 * 100% / 28)">B4 (2)</span>
                        <span class="text-center px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800" style="width: calc(1 * 100% / 28)">B5 (1)</span>
                    </div>
                    <div class="w-24 text-right shrink-0">Progrés %</div>
                </div>

                <!-- Llegenda de colors de casella -->
                <div class="min-w-[850px] flex items-center justify-between text-[11px] text-slate-400 mb-3 pb-2 border-b border-slate-800/80">
                    <div class="flex items-center gap-4">
                        <span class="flex items-center gap-1.5 text-emerald-400 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#5cb85c] inline-block border border-emerald-400"></span> Verd (✓): Superada (≥ 5)
                        </span>
                        <span class="flex items-center gap-1.5 text-rose-400 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#c9302c] inline-block border border-rose-500"></span> Roig (✗): Tasca passada no aconseguida
                        </span>
                        <span class="flex items-center gap-1.5 text-blue-300 font-semibold">
                            <span class="w-3 h-3 rounded bg-[#004b87] inline-block border border-blue-900"></span> Blau: Tasca pendent (futura)
                        </span>
                    </div>
                    <div class="text-[10px] text-slate-500">
                        Total: <strong>28 activitats oficials</strong>
                    </div>
                </div>

                <!-- Llistat de files d'alumnes -->
                <div class="min-w-[850px] space-y-2">
                    ${studentRows.map(r => {
                        const avatarObj = AVATARS.find(a => a.id === r.student.avatar) || AVATARS[0];
                        const studentSortedName = getSortableSurname(r.student);
                        return `
                            <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition">
                                <!-- Columna Alumne (Cognom primer) -->
                                <div class="w-64 shrink-0 flex items-center gap-2.5">
                                    <span class="text-xl">${avatarObj.icon}</span>
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5">
                                            <span class="text-xs font-black text-white truncate max-w-[140px]" title="${studentSortedName}">
                                                ${studentSortedName}
                                            </span>
                                            <span class="text-[9px] font-black px-1.5 py-0.2 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">
                                                ${r.student.grupId || r.student.classeId}
                                            </span>
                                        </div>
                                        <span class="text-[10px] text-slate-400 block truncate">
                                            Àlies: <strong class="text-slate-300">${r.student.alies}</strong> • NIA: <code>${r.student.nia}</code>
                                        </span>
                                    </div>
                                </div>

                                <!-- Columna de les 28 Caselles -->
                                <div class="flex-1 flex items-center gap-1 px-2">
                                    ${r.tasks.map((t, idx) => {
                                        let cellClass = '';
                                        let cellIcon = '';
                                        let titleText = '';
                                        if (t.status === 'done') {
                                            cellClass = 'bg-[#5cb85c] text-white border border-emerald-400/80 shadow-sm';
                                            cellIcon = '✓';
                                            titleText = '✓ Superada';
                                        } else if (t.status === 'failed') {
                                            cellClass = 'bg-[#c9302c] text-white border border-rose-500/80 shadow-sm';
                                            cellIcon = '✗';
                                            titleText = '✗ No superada (Tasca passada a Aules)';
                                        } else {
                                            cellClass = 'bg-[#004b87] text-blue-400/20 border border-blue-900/60';
                                            cellIcon = '';
                                            titleText = '⏳ Pendent (Futura)';
                                        }
                                        return `
                                            <div 
                                                class="flex-1 h-7 rounded-sm flex items-center justify-center text-[10px] font-black transition cursor-pointer hover:scale-125 hover:z-20 ${cellClass}"
                                                title="${studentSortedName} • ${t.nom} (${t.bloc} • ${t.xp} XP)\nEstat: ${titleText}"
                                            >
                                                ${cellIcon}
                                            </div>
                                        `;
                                    }).join('')}
                                </div>

                                <!-- Columna Progrés -->
                                <div class="w-24 text-right shrink-0">
                                    <span class="text-xs font-black ${r.pct >= 80 ? 'text-emerald-400' : (r.pct >= 50 ? 'text-amber-400' : 'text-blue-400')}">
                                        ${r.pct}%
                                    </span>
                                    <span class="text-[10px] text-slate-400 block">
                                        ${r.doneCount}/${r.totalCount}
                                    </span>
                                </div>
                            </div>
                        `;
                    }).join('')}

                    ${studentRows.length === 0 ? `
                        <div class="py-12 text-center text-slate-500 text-xs">
                            No s'han trobat alumnes amb els filtres seleccionats.
                        </div>
                    ` : ''}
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

    // Ordenar per cognom per defecte (estàndard acadèmic Ítaca)
    list.sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    const totalPossiblesXP = 1100; // Puntuació base del curs

    // Càlcul d'estadístiques per al resum superior
    const totalAlumnes = list.length;
    const totalXPGeneral = list.reduce((sum, s) => sum + (s.punts || 0), 0);
    const mitjanaXP = totalAlumnes > 0 ? Math.round(totalXPGeneral / totalAlumnes) : 0;
    const totalPuntsInsignies = list.reduce((sum, s) => sum + (state.getStudentPoints(s).insignies), 0);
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
                <td class="px-2 py-2.5 font-mono text-slate-500 text-[11px]">${idx + 1}</td>
                <td class="px-2.5 py-2.5 font-bold text-white whitespace-nowrap">
                    ${s.nomReal || '<span class="text-slate-500 font-normal italic">Sense nom real</span>'}
                    <span class="text-[10px] font-medium flex items-center gap-1 mt-0.5 leading-tight ${s.alies ? 'text-blue-300' : 'text-slate-500 italic'}">
                        <span>${avatar.icon}</span>
                        <span>${s.alies || 'Pendent d\'àlies'}</span>
                    </span>
                </td>
                <td class="px-2 py-2.5 whitespace-nowrap font-medium text-slate-400">
                    <span class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''}</span>
                    <span class="text-[10px] text-slate-500">(${s.classeId})</span>
                </td>
                
                <!-- 1. Punts Insígnies (Automàtic per mèrits i tasques atorgades) -->
                <td class="px-2.5 py-2 bg-amber-950/20 border-x border-amber-900/30 text-center whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-950/60 border border-amber-700/50 text-amber-300 font-black text-xs shadow-inner" title="${numBadges} insígnies atorgades">
                        <span>🏅</span> ${pts.insignies} <span class="text-[10px] text-amber-500 font-bold">XP</span>
                    </span>
                </td>

                <!-- 2. Punts Plataforma (Web) -->
                <td class="px-2.5 py-2.5 bg-blue-950/20 border-r border-blue-900/30 text-center whitespace-nowrap font-black text-cyan-300">
                    ${pts.web} <span class="text-[10px] font-normal text-slate-500">XP</span>
                </td>

                <!-- 3. Total Acumulat (XP) -->
                <td class="px-2.5 py-2.5 bg-purple-950/20 border-r border-purple-900/30 text-center whitespace-nowrap">
                    <span class="font-black text-amber-400 text-sm">⚡ ${pts.total}</span> <span class="text-[10px] text-slate-500 font-bold">XP</span>
                </td>

                <!-- 4. Monedes Digitals (CiberCoins) -->
                <td class="px-2.5 py-2.5 text-center font-black text-yellow-300 whitespace-nowrap border-r border-slate-800">
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-yellow-950/50 border border-yellow-700/40 text-yellow-300 font-black text-xs" title="${s.monedesAcumulades || s.monedes || 0} monedes acumulades en total">
                        <span>🪙</span> ${s.monedes || 0}
                    </span>
                </td>

                <!-- Nivell automàtic -->
                <td class="px-2.5 py-2.5 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-black ${lvl.colorBadge || 'bg-slate-800 text-slate-200 border border-slate-700'}" title="${lvl.descripcio || ''}">
                        <span>${lvl.emblema || '👑'}</span> ${lvl.nom}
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

    // Opcions de classe només del professor (classes individuals primer, Totes al final)
    const classOptionsHtml = `
        ${teacherClasses.map(c => `
            <option value="${c.id}" ${selectedClasseForNotes === c.id ? 'selected' : ''}>${c.nom}</option>
        `).join('')}
        ${teacherClasses.length > 1 ? `
            <option value="TOTES_MEUES" ${selectedClasseForNotes === 'TOTES_MEUES' ? 'selected' : ''}>Les meues classes (${teacherClassIds.join(', ')})</option>
        ` : ''}
    `;

    // Opcions de grup segons la classe seleccionada
    const relevantClassesForGroups = selectedClasseForNotes === 'TOTES_MEUES'
        ? teacherClasses
        : teacherClasses.filter(c => c.id === selectedClasseForNotes);
    const availableGroups = Array.from(new Set(relevantClassesForGroups.flatMap(c => c.grups || [])));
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
                    <span class="text-[10px] font-black uppercase tracking-wider text-amber-400 block">🏅 Punts Insígnies</span>
                    <span class="text-xl font-black text-amber-300">${totalPuntsInsignies} <span class="text-xs font-semibold text-amber-500">XP</span></span>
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
                    <button type="button" id="btn-refresh-admin-notes" class="px-3.5 py-2 bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5 cursor-pointer" title="Refrescar dades d'alumnes, àlies (onboarding) i punts des del servidor">
                        <span>🔄</span> Actualitzar
                    </button>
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
                            <th class="px-2 py-3 w-8">#</th>
                            <th class="px-2.5 py-3">Alumne / Àlies</th>
                            <th class="px-2 py-3">Grup</th>
                            <th class="px-2.5 py-3 bg-amber-950/30 text-amber-300 border-x border-amber-900/40 text-center">🏅 Punts Insígnies</th>
                            <th class="px-2.5 py-3 bg-blue-950/30 text-cyan-300 border-r border-blue-900/40 text-center">💻 Punts Web</th>
                            <th class="px-2.5 py-3 bg-purple-950/30 text-amber-400 border-r border-purple-900/40 text-center">⚡ Total XP</th>
                            <th class="px-2.5 py-3 text-center text-yellow-300 border-r border-slate-800">🪙 Monedes</th>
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
                💡 <strong>Punts d'Insígnies Automàtics:</strong> En atorgar qualsevol insígnia a un alumne (botó 🏅 Mèrits o 🏅 Insígnia en Bloc), se sumen automàticament els punts XP i les monedes sense necessitat d'introduir cap número manualment!
            </p>
        </div>
    `;
}

function renderCompresTab() {
    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const studentsById = new Map(state.students.map(s => [s.id, s]));
    const catalegById = new Map((state.beneficisCataleg || []).map(b => [b.id, b]));

    // Totes les compres dels alumnes de les classes del docent
    let allTeacherPurchases = (state.beneficisAdquirits || [])
        .map(p => ({
            ...p,
            student: studentsById.get(p.alumne_id) || null,
            benefici: catalegById.get(p.benefici_id) || null
        }))
        .filter(p => p.student && teacherClassIds.includes(p.student.classeId));

    const totalCompres = allTeacherPurchases.length;
    const pendentsCount = allTeacherPurchases.filter(p => p.estat === 'sol_licitat').length;
    const aplicadesCount = allTeacherPurchases.filter(p => p.estat === 'consumit' || p.estat === 'aprovat').length;
    const monedesGastades = allTeacherPurchases
        .filter(p => p.estat !== 'rebutjat')
        .reduce((sum, p) => sum + (p.cost_monedes || 0), 0);

    // Aplicar filtres de classe i estat
    let list = allTeacherPurchases;
    if (selectedClasseForCompres !== 'TOTES_MEUES') {
        list = list.filter(p => p.student && p.student.classeId === selectedClasseForCompres);
    }
    if (selectedEstatForCompres !== 'TOTS') {
        list = list.filter(p => p.estat === selectedEstatForCompres);
    }

    const formatPurchaseDate = (iso) => {
        if (!iso) return '-';
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit' }) + ' ' +
                d.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { return '-'; }
    };

    const getEstatBadge = (estat) => {
        if (estat === 'aprovat') return '<span class="px-2 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-[10px] font-black">✅ Aprovat</span>';
        if (estat === 'consumit') return '<span class="px-2 py-0.5 rounded-lg bg-blue-950/80 border border-blue-500/60 text-blue-300 text-[10px] font-black">🎉 Aplicat</span>';
        if (estat === 'rebutjat') return '<span class="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[10px] font-black">❌ Rebutjat</span>';
        return '<span class="px-2 py-0.5 rounded-lg bg-amber-950/80 border border-amber-500/60 text-amber-300 text-[10px] font-black">🟡 Pendent</span>';
    };

    const rowsHtml = list.length === 0 ? `
        <tr>
            <td colspan="6" class="text-center py-12 text-slate-400">
                <div class="text-3xl mb-2">🛍️</div>
                <p class="font-bold text-sm text-slate-300">Encara no hi ha cap compra registrada amb estos filtres.</p>
                <p class="text-xs text-slate-500 mt-1">Quan un alumne bescanvie CiberCoins a la Tenda, apareixerà ací i rebràs una finestra emergent d'avís.</p>
            </td>
        </tr>
    ` : list.map(p => {
        const s = p.student;
        const ben = p.benefici;
        const icona = ben ? ben.icona : '🎁';
        const benNom = ben ? ben.nom : p.benefici_id;
        return `
            <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 text-xs transition ${p.estat === 'sol_licitat' ? 'bg-amber-950/15' : ''}">
                <td class="px-3 py-3 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                    ${formatPurchaseDate(p.sol_licitat_el)}
                </td>
                <td class="px-3 py-3 whitespace-nowrap">
                    <span class="font-bold text-white block">${s.nomReal || s.alies || 'Alumne'}</span>
                    <span class="text-[10px] text-slate-400">
                        ${s.alies ? `<span class="text-blue-300 font-semibold">«${s.alies}»</span> • ` : ''}
                        <span class="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''} (${s.classeId})</span>
                    </span>
                </td>
                <td class="px-3 py-3">
                    <div class="flex items-center gap-2">
                        <span class="text-lg flex-shrink-0">${icona}</span>
                        <div>
                            <span class="font-black text-amber-200 block">${benNom}</span>
                            ${p.notes_alumne ? `<span class="text-[11px] text-cyan-300 italic block">💬 «${p.notes_alumne}»</span>` : ''}
                        </div>
                    </div>
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded-lg bg-amber-950/70 border border-amber-600/50 text-amber-300 font-black">
                        🪙 ${p.cost_monedes || 1}
                    </span>
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    ${getEstatBadge(p.estat)}
                </td>
                <td class="px-3 py-3 text-center whitespace-nowrap">
                    <div class="flex items-center justify-center gap-1.5">
                        ${p.estat === 'sol_licitat' ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="aprovat" class="btn-purchase-status px-2.5 py-1 rounded-lg bg-emerald-900/70 hover:bg-emerald-700 text-emerald-200 border border-emerald-600/60 font-bold text-[11px] transition cursor-pointer" title="Aprovar sol·licitud (pendent d'aplicar a classe)">
                                ✅ Aprovar
                            </button>
                        ` : ''}
                        ${(p.estat === 'sol_licitat' || p.estat === 'aprovat') ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="consumit" class="btn-purchase-status px-2.5 py-1 rounded-lg bg-blue-900/70 hover:bg-blue-700 text-blue-200 border border-blue-600/60 font-bold text-[11px] transition cursor-pointer" title="Marcar com a aplicat/consumit">
                                🎉 Aplicat
                            </button>
                        ` : ''}
                        ${p.estat !== 'rebutjat' ? `
                            <button type="button" data-purchase-id="${p.id}" data-new-status="rebutjat" class="btn-purchase-status px-2 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-800 text-rose-300 border border-rose-700/60 font-bold text-[11px] transition cursor-pointer" title="Rebutjar i retornar les CiberCoins a l'alumne">
                                ↩️ Retornar 🪙
                            </button>
                        ` : '<span class="text-[10px] text-slate-500 italic">Monedes retornades</span>'}
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    return `
        <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800">
                <div>
                    <h3 class="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                        <span>🛍️</span> Registre Global de Compres a la Tenda
                    </h3>
                    <p class="text-xs text-slate-400 mt-0.5">
                        Llistat en directe de totes les millores adquirides per l'alumnat amb les seues CiberCoins.
                    </p>
                </div>
                <button type="button" id="btn-refresh-admin-compres" class="px-3.5 py-2 bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-300 border border-cyan-700/60 font-extrabold text-xs rounded-xl shadow-md transition hover:scale-105 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto">
                    <span>🔄</span> Actualitzar Compres
                </button>
            </div>

            <!-- KPIs -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div class="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Total Compres</span>
                    <span class="text-xl font-black text-white">${totalCompres}</span>
                </div>
                <div class="bg-amber-950/30 border border-amber-800/50 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-amber-400 block">🟡 Pendents</span>
                    <span class="text-xl font-black text-amber-300">${pendentsCount}</span>
                </div>
                <div class="bg-emerald-950/30 border border-emerald-800/50 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-emerald-400 block">🎉 Aprovades / Aplicades</span>
                    <span class="text-xl font-black text-emerald-300">${aplicadesCount}</span>
                </div>
                <div class="bg-yellow-950/30 border border-yellow-800/40 p-3.5 rounded-2xl">
                    <span class="text-[10px] font-black uppercase tracking-wider text-yellow-400 block">🪙 CiberCoins Canviades</span>
                    <span class="text-xl font-black text-yellow-300">${monedesGastades}</span>
                </div>
            </div>

            <!-- Filtres -->
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" data-compres-classe="TOTES_MEUES" class="btn-sel-compres-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForCompres === 'TOTES_MEUES' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        👥 Totes les meues classes
                    </button>
                    ${teacherClasses.map(c => `
                        <button type="button" data-compres-classe="${c.id}" class="btn-sel-compres-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForCompres === c.id ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            🏫 ${c.id}
                        </button>
                    `).join('')}
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${[
                        { id: 'TOTS', lbl: 'Tots els estats' },
                        { id: 'sol_licitat', lbl: '🟡 Pendents' },
                        { id: 'aprovat', lbl: '✅ Aprovats' },
                        { id: 'consumit', lbl: '🎉 Aplicats' },
                        { id: 'rebutjat', lbl: '❌ Rebutjats' }
                    ].map(st => `
                        <button type="button" data-compres-estat="${st.id}" class="btn-sel-compres-estat px-2.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${selectedEstatForCompres === st.id ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                            ${st.lbl}
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Taula -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-slate-950/80 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                            <th class="px-3 py-3">Data</th>
                            <th class="px-3 py-3">Alumne</th>
                            <th class="px-3 py-3">Millora Adquirida</th>
                            <th class="px-3 py-3 text-center">Cost</th>
                            <th class="px-3 py-3 text-center">Estat</th>
                            <th class="px-3 py-3 text-center">Accions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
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

function renderInsigniesTab() {
    const inactiveBadges = state.getInactiveBadges ? state.getInactiveBadges() : [];
    const totalBadges = INSIGNIES.length;
    const inactivesCount = inactiveBadges.length;
    const activesCount = totalBadges - inactivesCount;

    // Comptadors per categoria
    const countBlocs = INSIGNIES.filter(b => b.categoria === 'PRO' || b.categoria === 'SUPERAT').length;
    const countActivitats = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT').length;
    const countEspecials = INSIGNIES.filter(b => b.categoria === 'ESPECIAL').length;
    const countMecanografia = INSIGNIES.filter(b => b.categoria === 'MECANOGRAFIA').length;
    const countKahoots = INSIGNIES.filter(b => b.categoria && b.categoria.startsWith('KAHOOT')).length;
    const countPlati = INSIGNIES.filter(b => b.categoria === 'PLATINUM').length;
    const countPenals = INSIGNIES.filter(b => b.categoria === 'PENALITZACIO').length;

    // Filtre per text i per categoria
    const q = (insigniaSearchQuery || '').toLowerCase().trim();
    const filtered = INSIGNIES.filter(b => {
        // Filtre categoria
        if (insigniaFilterCat === 'BLOCS' && b.categoria !== 'PRO' && b.categoria !== 'SUPERAT') return false;
        if (insigniaFilterCat === 'ACTIVITATS' && b.categoria !== 'ACTIVITAT') return false;
        if (insigniaFilterCat === 'ESPECIALS' && b.categoria !== 'ESPECIAL') return false;
        if (insigniaFilterCat === 'MECANOGRAFIA' && b.categoria !== 'MECANOGRAFIA') return false;
        if (insigniaFilterCat === 'KAHOOT' && (!b.categoria || !b.categoria.startsWith('KAHOOT'))) return false;
        if (insigniaFilterCat === 'PLATINUM' && b.categoria !== 'PLATINUM') return false;
        if (insigniaFilterCat === 'PENALITZACIO' && b.categoria !== 'PENALITZACIO') return false;

        // Filtre cerca
        if (q) {
            const idMatch = (b.id || '').toLowerCase().includes(q);
            const nomMatch = (b.nom || '').toLowerCase().includes(q);
            const descMatch = (b.descripcio || '').toLowerCase().includes(q);
            if (!idMatch && !nomMatch && !descMatch) return false;
        }
        return true;
    });

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const allTeacherStudents = state.students.filter(s => teacherClassIds.includes(s.classeId));

    // Filtrar alumnes segons la classe i grup seleccionats a la pestanya d'insígnies
    let classScopedStudents = selectedClasseForInsignies === 'TOTES_MEUES'
        ? allTeacherStudents
        : allTeacherStudents.filter(s => s.classeId === selectedClasseForInsignies);

    const availableGrupsInsignies = [...new Set(classScopedStudents.map(s => s.grupId).filter(Boolean))].sort();
    if (selectedGrupForInsignies !== 'TOTS' && !availableGrupsInsignies.includes(selectedGrupForInsignies)) {
        selectedGrupForInsignies = 'TOTS';
    }

    const teacherStudents = selectedGrupForInsignies === 'TOTS'
        ? classScopedStudents
        : classScopedStudents.filter(s => s.grupId === selectedGrupForInsignies);

    const scopeLabel = selectedGrupForInsignies !== 'TOTS'
        ? `Grup 1r ${selectedGrupForInsignies.replace('1', '')} (${selectedClasseForInsignies})`
        : (selectedClasseForInsignies === 'TOTES_MEUES' ? 'Totes les meues classes' : `Classe ${selectedClasseForInsignies}`);

    const cardsHtml = filtered.map(b => {
        const isActive = !inactiveBadges.includes(b.id);
        const catStyle = CATEGORIES_INSIGNIA[b.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
        const icon = catStyle.icon || '🎖️';
        const isPlat = b.categoria === 'PLATINUM';
        const isPenal = b.categoria === 'PENALITZACIO';
        const isKahootNonGold = b.categoria && b.categoria.startsWith('KAHOOT') && b.id !== 'KHT_01';
        const countsForPlati = isActive && !isPlat && !isPenal && !isKahootNonGold;

        const holdersCount = teacherStudents.filter(s => state.getStudentBadges(s.id).includes(b.id)).length;

        let statusFooterText = '';
        if (!isActive) {
            statusFooterText = '⚠️ Amagada (exclosa de la Vitrina i del recompte)';
        } else if (isPenal) {
            statusFooterText = '📋 Registre de Convivència (no compta per al Platí)';
        } else if (isPlat) {
            statusFooterText = '💎 Trofeu final automàtic en assolir tots els mèrits actius';
        } else if (isKahootNonGold) {
            statusFooterText = '🏆 Visible a la Vitrina (no obligatòria per al Platí)';
        } else {
            statusFooterText = 'Visible a la Vitrina i compta per al Platí';
        }

        return `
            <div data-card-badge-id="${b.id}" class="card-open-badge-holders relative p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer hover:border-purple-500/60 ${isActive ? 'bg-slate-900/90 border-slate-700/80 shadow-md' : 'bg-slate-950/60 border-amber-900/40 opacity-75'}" title="Clica per veure els alumnes que tenen esta insígnia">
                <div>
                    <!-- Capçalera targeta: Imatge + Codi + Categoria + Estat -->
                    <div class="flex items-start justify-between gap-3 mb-3">
                        <div class="flex items-center gap-3">
                            <div class="w-14 h-14 rounded-xl bg-slate-950 border border-slate-800 p-1 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                <img src="${b.imatge}" alt="${b.nom}" class="w-full h-full object-contain ${!isActive ? 'grayscale opacity-50' : ''}" onerror="this.src='assets/insignies/Ins_Esp_01_Benvingut.jpg'" />
                                ${!isActive ? `<div class="absolute inset-0 bg-slate-950/60 flex items-center justify-center text-xs">🔒</div>` : ''}
                            </div>
                            <div>
                                <span class="font-mono text-[10px] text-slate-400 block">${b.id}</span>
                                <h4 class="text-sm font-black text-white leading-tight ${isPlat ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300' : ''}">${b.nom}</h4>
                                <span class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 border ${catStyle.badgePill}">
                                    <span>${icon}</span> ${catStyle.nom}
                                </span>
                            </div>
                        </div>

                        <!-- Indicador d'estat -->
                        <div>
                            ${isActive ? `
                                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Activa
                                </span>
                            ` : `
                                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black bg-slate-800 border border-slate-700 text-slate-400">
                                    ⚪ Amagada
                                </span>
                            `}
                        </div>
                    </div>

                    <!-- Recompenses, Valors i Recompte d'alumnes -->
                    <div class="flex flex-wrap items-center gap-2 mb-2.5 text-xs font-bold">
                        <span class="px-2 py-0.5 rounded-md ${b.punts > 0 ? 'bg-amber-950/60 border border-amber-600/40 text-amber-300' : (b.punts < 0 ? 'bg-rose-950/60 border border-rose-600/40 text-rose-300' : 'bg-slate-800 text-slate-400')}">
                            ${b.punts > 0 ? `+${b.punts} XP` : (b.punts < 0 ? `${b.punts} XP` : '0 XP')}
                        </span>
                        ${b.monedes > 0 ? `
                            <span class="px-2 py-0.5 rounded-md bg-yellow-950/60 border border-yellow-500/40 text-yellow-300 flex items-center gap-1 font-black">
                                🪙 +${b.monedes} ${b.monedes === 1 ? 'Moneda' : 'Monedes'}
                            </span>
                        ` : ''}
                        <span class="px-2 py-0.5 rounded-md ${teacherStudents.length > 0 && holdersCount === teacherStudents.length ? 'bg-emerald-950/90 border border-emerald-500/70 text-emerald-300 shadow-sm shadow-emerald-950/50' : (holdersCount > 0 ? 'bg-indigo-950/80 border border-indigo-500/50 text-indigo-200' : 'bg-slate-800/80 border border-slate-700 text-slate-400')} flex items-center gap-1 font-black" title="Alumnes amb esta insígnia dins de ${scopeLabel}">
                            <span>${teacherStudents.length > 0 && holdersCount === teacherStudents.length ? '✓' : '👥'}</span> ${holdersCount} / ${teacherStudents.length}
                        </span>
                        ${isPlat ? `
                            <span class="px-2 py-0.5 rounded-md bg-cyan-950 border border-cyan-400/40 text-cyan-300 text-[10px] font-black">
                                💎 Trofeu 100%
                            </span>
                        ` : ''}
                    </div>

                    <!-- Descripció -->
                    <p class="text-xs text-slate-300 leading-relaxed bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/80 mb-3 line-clamp-3" title="${b.descripcio || ''}">
                        ${b.descripcio || 'Sense descripció'}
                    </p>
                </div>

                <!-- Botó d'acció toggle -->
                <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-2 mt-auto">
                    <span class="text-[10px] ${!isActive ? 'text-amber-400 font-semibold' : (countsForPlati ? 'text-slate-400' : 'text-slate-500')}">
                        ${statusFooterText}
                    </span>
                    <button type="button" data-toggle-insignia="${b.id}" class="btn-toggle-insignia px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${isActive ? 'bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-500/50' : 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400 shadow-md shadow-emerald-950/50'}">
                        ${isActive ? '⚪ Amagar' : '🟢 Activar'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    return `
        <div class="space-y-6 animate-fade-in">
            <!-- Capçalera i KPIs de la Pestanya d'Insígnies -->
            <div class="p-6 rounded-3xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/40 border border-slate-800 shadow-xl">
                <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                    <div>
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950 border border-purple-500/40 text-purple-300 text-xs font-black uppercase mb-2">
                            <span>🏅</span> Gestió del Catàleg Oficial
                        </div>
                        <h2 class="text-xl sm:text-2xl font-black text-white">Configuració d'Insígnies Actives i Amagades</h2>
                        <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                            Controla quines insígnies estan actives al curs. Pots amagar temporalment insígnies condicionades a activitats externes (com <strong class="text-white">«ESP - Visitant TIC»</strong> si no es fa l'excursió) perquè no perjudiquen el recompte ni impedisquen assolir la <strong class="text-cyan-300">Insígnia Platí (100%)</strong>.
                        </p>
                    </div>

                    <!-- Botó de Sincronització Núvol -->
                    <button id="btn-sync-insignies-cloud" class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs shadow-lg transition flex items-center gap-2 flex-shrink-0">
                        <span>☁️</span> Sincronitzar amb Núvol
                    </button>
                </div>

                <!-- 3 KPIs Resum -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-purple-950 border border-purple-600/40 flex items-center justify-center text-2xl">
                            🎖️
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-slate-400">Total Catàleg</span>
                            <div class="text-2xl font-black text-white">${totalBadges}</div>
                            <span class="text-[10px] text-slate-400">Insígnies definides</span>
                        </div>
                    </div>

                    <div class="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/50 flex items-center justify-center text-2xl">
                            🟢
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-emerald-400">Insígnies Actives</span>
                            <div class="text-2xl font-black text-emerald-300">${activesCount}</div>
                            <span class="text-[10px] text-slate-400">Visibles a la Vitrina de l'alumnat</span>
                        </div>
                    </div>

                    <div class="bg-slate-900/90 border border-amber-500/30 p-4 rounded-2xl flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-amber-950 border border-amber-500/50 flex items-center justify-center text-2xl">
                            ⚪
                        </div>
                        <div>
                            <span class="text-[11px] font-black uppercase text-amber-400">Amagades / Inactives</span>
                            <div class="text-2xl font-black text-amber-300">${inactivesCount}</div>
                            <span class="text-[10px] text-slate-400">Excloses del recompte</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Filtre per Classe i Grup (per veure recomptes i alumnes filtrats) -->
            <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-slate-900/90 p-3.5 rounded-2xl border border-indigo-500/30">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[11px] font-black uppercase tracking-wider text-indigo-300 mr-1">🏫 Classe:</span>
                    ${teacherClasses.map(c => `
                        <button type="button" data-ins-classe="${c.id}" class="btn-sel-insignies-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForInsignies === c.id ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            ${c.id}
                        </button>
                    `).join('')}
                    ${teacherClasses.length > 1 ? `
                        <button type="button" data-ins-classe="TOTES_MEUES" class="btn-sel-insignies-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${selectedClasseForInsignies === 'TOTES_MEUES' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                            👥 Totes
                        </button>
                    ` : ''}

                    <span class="hidden sm:inline text-slate-700 mx-1">|</span>
                    <span class="text-[11px] font-black uppercase tracking-wider text-slate-400 mr-1">Grup:</span>
                    <button type="button" data-ins-grup="TOTS" class="btn-sel-insignies-grup px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${selectedGrupForInsignies === 'TOTS' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                        Tots
                    </button>
                    ${availableGrupsInsignies.map(g => `
                        <button type="button" data-ins-grup="${g}" class="btn-sel-insignies-grup px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${selectedGrupForInsignies === g ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                            1r ${g.replace('1', '')}
                        </button>
                    `).join('')}
                </div>
                <span class="text-[11px] text-slate-400 font-semibold whitespace-nowrap">
                    👥 <strong class="text-indigo-200">${scopeLabel}</strong> (${teacherStudents.length} ${teacherStudents.length === 1 ? 'alumne' : 'alumnes'}) • Clica una insígnia per veure qui la té
                </span>
            </div>

            <!-- Barra de Filtres i Cerca -->
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                <!-- Filtres per Categoria -->
                <div class="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
                    <button data-cat="ALL" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'ALL' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        Totes (${totalBadges})
                    </button>
                    <button data-cat="PLATINUM" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'PLATINUM' ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700'}">
                        💎 Trofeu Platí (${countPlati})
                    </button>
                    <button data-cat="BLOCS" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'BLOCS' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🥇 Blocs i PRO (${countBlocs})
                    </button>
                    <button data-cat="ACTIVITATS" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'ACTIVITATS' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🔵 Reptes (${countActivitats})
                    </button>
                    <button data-cat="ESPECIALS" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'ESPECIALS' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🟣 Especials (${countEspecials})
                    </button>
                    <button data-cat="MECANOGRAFIA" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'MECANOGRAFIA' ? 'bg-orange-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        ⌨️ Mecanografia (${countMecanografia})
                    </button>
                    <button data-cat="KAHOOT" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'KAHOOT' ? 'bg-yellow-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🏆 Kahoots (${countKahoots})
                    </button>
                    <button data-cat="PENALITZACIO" class="btn-filter-insignies-cat px-3 py-1.5 rounded-xl text-xs font-black transition ${insigniaFilterCat === 'PENALITZACIO' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                        🔴 Incidències (${countPenals})
                    </button>
                </div>

                <!-- Input Cerca -->
                <div class="relative sm:w-64">
                    <input id="input-search-insignies" type="text" value="${insigniaSearchQuery}" placeholder="Cerca insígnia..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 pl-8" />
                    <span class="absolute left-2.5 top-2 text-slate-500 text-xs">🔍</span>
                </div>
            </div>

            <!-- Graella de Targetes d'Insígnies -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${cardsHtml.length > 0 ? cardsHtml : `
                    <div class="col-span-full text-center py-12 text-slate-500 text-sm">
                        No s'ha trobat cap insígnia amb els criteris seleccionats.
                    </div>
                `}
            </div>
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

    // Control de desbloqueig de nivells de mecanografia (respectant la classe seleccionada o totes)
    document.querySelectorAll('.btn-set-meca-level').forEach(btn => {
        btn.addEventListener('click', () => {
            const raw = parseInt(btn.getAttribute('data-meca-set'), 10);
            const lvl = isNaN(raw) ? 0 : raw;
            state.setMecaMaxUnlockedLevel(lvl, selectedClasseForControl);
            sound.playSuccess();
            renderAdmin();
        });
    });

    document.getElementById('btn-meca-dec')?.addEventListener('click', () => {
        const cur = state.getClassMecaMaxLevel(selectedClasseForControl);
        if (cur > 0) {
            state.setMecaMaxUnlockedLevel(cur - 1, selectedClasseForControl);
            sound.playClick();
            renderAdmin();
        }
    });

    document.getElementById('btn-meca-inc')?.addEventListener('click', () => {
        const cur = state.getClassMecaMaxLevel(selectedClasseForControl);
        if (cur < 25) {
            state.setMecaMaxUnlockedLevel(cur + 1, selectedClasseForControl);
            sound.playSuccess();
            renderAdmin();
        }
    });

    // Interruptor d'obertura/tancament de la Tenda de CiberCoins
    document.getElementById('btn-toggle-botiga-oberta')?.addEventListener('click', () => {
        const currentlyOpen = state.isBotigaOberta(selectedClasseForControl);
        state.setBotigaOberta(!currentlyOpen, selectedClasseForControl);
        renderAdmin();
    });

    // Botons d'actualització en directe (Matriu de Tasques, Qualificacions i Compres Tenda)
    ['btn-refresh-admin-matriu', 'btn-refresh-admin-notes', 'btn-refresh-admin-compres'].forEach(btnId => {
        const refreshBtn = document.getElementById(btnId);
        if (refreshBtn) {
            refreshBtn.addEventListener('click', async () => {
                sound.playClick();
                refreshBtn.disabled = true;
                refreshBtn.innerHTML = '<span>⏳</span> Actualitzant...';
                await state.refreshStudentsFromCloud(true);
                sound.playSuccess();
                renderAdmin();
            });
        }
    });

    // Filtres i accions de la pestanya Compres Tenda
    document.querySelectorAll('.btn-sel-compres-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedClasseForCompres = btn.getAttribute('data-compres-classe');
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-compres-estat').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedEstatForCompres = btn.getAttribute('data-compres-estat');
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-purchase-status').forEach(btn => {
        btn.addEventListener('click', async () => {
            const pId = btn.getAttribute('data-purchase-id');
            const newStatus = btn.getAttribute('data-new-status');
            if (newStatus === 'rebutjat') {
                if (!confirm('Vols rebutjar esta sol·licitud i retornar automàticament les CiberCoins a l\'alumne?')) {
                    return;
                }
            }
            btn.disabled = true;
            await state.actualitzarEstatBenefici(pId, newStatus);
            sound.playSuccess();
            renderAdmin();
        });
    });

    // Filtres de notes
    document.getElementById('sel-notes-classe')?.addEventListener('change', (e) => {
        selectedClasseForNotes = e.target.value;
        selectedGrupForNotes = 'TOTS';
        renderAdmin();
    });

    document.getElementById('sel-notes-grup')?.addEventListener('change', (e) => {
        selectedGrupForNotes = e.target.value;
        renderAdmin();
    });

    // Esdeveniments de la Matriu de Tasques (Seguiment Curricular)
    document.querySelectorAll('.btn-sel-matriu-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedClasseForMatriu = btn.getAttribute('data-matriu-classe');
            selectedGrupForMatriu = 'TOTS';
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-matriu-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedGrupForMatriu = btn.getAttribute('data-matriu-grup');
            sound.playClick();
            renderAdmin();
        });
    });

    const matriuSearchInput = document.getElementById('input-search-matriu');
    if (matriuSearchInput) {
        matriuSearchInput.addEventListener('input', (e) => {
            matriuSearchQuery = e.target.value;
            renderAdmin();
            const reInput = document.getElementById('input-search-matriu');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    document.getElementById('select-matriu-sort')?.addEventListener('change', (e) => {
        matriuSortOrder = e.target.value;
        sound.playClick();
        renderAdmin();
    });

    // Controls del configurador de tasques passades
    document.getElementById('btn-toggle-config-passades')?.addEventListener('click', () => {
        showConfigPassadesModal = !showConfigPassadesModal;
        sound.playClick();
        renderAdmin();
    });

    document.getElementById('btn-close-config-passades')?.addEventListener('click', () => {
        showConfigPassadesModal = false;
        sound.playClick();
        renderAdmin();
    });

    document.querySelectorAll('.btn-quick-passada').forEach(btn => {
        btn.addEventListener('click', () => {
            const act = btn.getAttribute('data-quick-bloc');
            const targetClass = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
            sound.playClick();
            if (act === 'RESET_B1' || act === 'B1_AULES') {
                state.setBlocTasquesPassades('B1', true, targetClass, false); // Només les 12 d'Aules
                state.setBlocTasquesPassades('B2', false, targetClass, true);
                state.setBlocTasquesPassades('B3', false, targetClass, true);
                state.setBlocTasquesPassades('B4', false, targetClass, true);
                state.setBlocTasquesPassades('B5', false, targetClass, true);
                // Assegurar que Tour i Escape Room queden expressament en blau
                const list = targetClass && state.classConfig[targetClass] ? state.classConfig[targetClass].tasquesPassades : state.tasquesPassades;
                ['B1_R0', 'B1_FINAL'].forEach(id => {
                    const idx = list.indexOf(id);
                    if (idx >= 0) list.splice(idx, 1);
                });
                if (targetClass && state.classConfig[targetClass]) state.saveClassConfig();
                else state.saveTasquesPassades();
            } else if (act === 'B1_TOT') {
                state.setBlocTasquesPassades('B1', true, targetClass, true);
            } else if (act === 'B2') {
                state.setBlocTasquesPassades('B2', true, targetClass, true);
            } else if (act === 'B3') {
                state.setBlocTasquesPassades('B3', true, targetClass, true);
            }
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-toggle-task-passada').forEach(btn => {
        btn.addEventListener('click', () => {
            const tId = btn.getAttribute('data-toggle-task-id');
            const targetClass = selectedClasseForMatriu !== 'TOTES_MEUES' ? selectedClasseForMatriu : null;
            if (tId) {
                sound.playClick();
                state.toggleTascaPassada(tId, targetClass);
                renderAdmin();
            }
        });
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

    // Cerca en temps real al catàleg d'insígnies
    const inputSearchInsignies = document.getElementById('input-search-insignies');
    if (inputSearchInsignies) {
        inputSearchInsignies.addEventListener('input', (e) => {
            insigniaSearchQuery = e.target.value;
            renderAdmin();
            const reInput = document.getElementById('input-search-insignies');
            if (reInput) {
                reInput.focus();
                reInput.setSelectionRange(reInput.value.length, reInput.value.length);
            }
        });
    }

    // Filtres de categoria per a les insígnies
    document.querySelectorAll('.btn-filter-insignies-cat').forEach(btn => {
        btn.addEventListener('click', () => {
            insigniaFilterCat = btn.getAttribute('data-cat') || 'ALL';
            sound.playClick();
            renderAdmin();
        });
    });

    // Filtre per classe i grup a la pestanya Catàleg d'Insígnies
    document.querySelectorAll('.btn-sel-insignies-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedClasseForInsignies = btn.getAttribute('data-ins-classe');
            selectedGrupForInsignies = 'TOTS';
            sound.playClick();
            renderAdmin();
        });
    });

    document.querySelectorAll('.btn-sel-insignies-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedGrupForInsignies = btn.getAttribute('data-ins-grup');
            sound.playClick();
            renderAdmin();
        });
    });

    // Obrir modal amb tots els alumnes que tenen una insígnia en polsar sobre la seua targeta
    document.querySelectorAll('.card-open-badge-holders').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-toggle-insignia')) return;
            const bId = card.getAttribute('data-card-badge-id');
            if (!bId) return;
            sound.playClick();
            openBadgeHoldersModal(bId, selectedClasseForInsignies, 'holders', selectedGrupForInsignies);
        });
    });

    // Toggle d'estat activa / amagada d'una insígnia
    document.querySelectorAll('.btn-toggle-insignia').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const bId = btn.getAttribute('data-toggle-insignia');
            if (!bId) return;
            btn.disabled = true;
            sound.playClick();
            await state.toggleBadgeActive(bId);
            renderAdmin();
        });
    });

    // Sincronitzar insígnies amb el núvol
    document.getElementById('btn-sync-insignies-cloud')?.addEventListener('click', async () => {
        if (!supabaseManager.isCloudActive) {
            alert('⚠️ Supabase no està connectat encara.');
            return;
        }
        await state.syncWithCloud();
        sound.playSuccess();
        alert('✅ Catàleg d\'insígnies sincronitzat amb el núvol correctament!');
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
    csvContent += 'Nom_Real,NIA,Alies,Classe,Grup,Contrasenya,Punts_Insignies,Punts_Plataforma_Web,Total_XP,Monedes,Nivell,Nota_Sobre_10\n';

    list.forEach(s => {
        const pts = state.getStudentPoints(s);
        const lvl = getLevelForXP(pts.total);
        const nota = Math.min(10, (pts.total / 1100) * 10).toFixed(1);
        csvContent += `"${s.nomReal || ''}","${s.nia || ''}","${s.alies || ''}","${s.classeId}","${s.grupId || ''}","${s.password || s.pin || ''}","${pts.insignies}","${pts.web}","${pts.total}","${s.monedes || 0}","${lvl.nom}","${nota}"\n`;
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
function showManageBadgesModal(studentId) {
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
    const directPenalties = penaltyBadges.filter(b => b.tipusPenalitzacio !== 'progressiva');
    const progressivePenalties = penaltyBadges.filter(b => b.tipusPenalitzacio === 'progressiva');
    const activeForcedLock = state.getActiveForcedPenaltyBadge(student);

    const renderProgressivePenaltyItem = (b) => {
        const curA = state.getPenaltyWarningsCount(student, b.id);
        const maxA = b.maxAvisos || 5;
        const perAvis = b.puntsPerAvis || -10;
        const isComplete = curA >= maxA;
        const segmentsHtml = Array.from({ length: maxA }, (_, i) => `
            <span class="h-2 flex-1 rounded-full ${i < curA ? (isComplete ? 'bg-rose-500 shadow-sm shadow-rose-500/50' : 'bg-amber-400') : 'bg-slate-800 border border-slate-700'}"></span>
        `).join('');

        return `
            <div class="p-3 rounded-2xl ${isComplete ? 'bg-rose-950/50 border border-rose-500/70 shadow-md' : (curA > 0 ? 'bg-amber-950/25 border border-amber-700/50' : 'bg-slate-800/60 border border-slate-700/60')} transition-all">
                <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <img src="${b.imatge}" alt="${b.nom}" class="w-10 h-10 rounded-xl object-contain bg-slate-950 border ${isComplete ? 'border-rose-500' : 'border-slate-700'} shadow flex-shrink-0" />
                        <div class="min-w-0">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="text-xs font-black text-white">${b.nom}</span>
                                <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-rose-950 text-rose-300 border border-rose-700">
                                    ${perAvis} XP / avís
                                </span>
                                <span class="text-[10px] font-black px-1.5 py-0.2 rounded-full ${isComplete ? 'bg-rose-600 text-white' : 'bg-slate-900 text-amber-300 border border-amber-700/50'}">
                                    ${curA}/${maxA} ${isComplete ? '• INSÍGNIA ACTIVA (14d)' : ''}
                                </span>
                            </div>
                            <p class="text-[10px] text-slate-400 line-clamp-1 mt-0.5">${b.descripcio || ''}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" data-warn-badge-id="${b.id}" data-warn-delta="-1" ${curA <= 0 ? 'disabled' : ''} class="btn-adjust-warning px-2.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${curA <= 0 ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-slate-700 hover:bg-slate-600 text-white'}">
                            ➖
                        </button>
                        <button type="button" data-warn-badge-id="${b.id}" data-warn-delta="1" ${curA >= maxA ? 'disabled' : ''} class="btn-adjust-warning px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${curA >= maxA ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-rose-700 hover:bg-rose-600 text-white shadow'}">
                            ➕ Avís (${perAvis} XP)
                        </button>
                    </div>
                </div>
                <div class="flex items-center gap-1 mt-2.5">
                    ${segmentsHtml}
                </div>
            </div>
        `;
    };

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
                            ${b.monedes ? `<span class="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-yellow-950 text-yellow-300 border border-yellow-600 flex items-center gap-0.5">🪙 +${b.monedes}</span>` : ''}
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
                            NIA: <span class="font-mono text-cyan-300 font-bold">${student.nia || '-'}</span> • Total: <strong class="text-amber-400 font-black">${pts.total} XP</strong> • Monedes: <strong class="text-yellow-400 font-black">🪙 ${student.monedes || 0}</strong> • Nivell: <span class="text-purple-300 font-extrabold">${lvl.nom}</span>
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

                        ${activeForcedLock ? `
                            <div class="mb-3 p-3 rounded-2xl bg-rose-950/70 border border-rose-500/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                <div>
                                    <span class="font-black text-rose-200 block">🔒 Insígnia destacada bloquejada: ${activeForcedLock.badge.nom}</span>
                                    <span class="text-[11px] text-rose-300/90">${activeForcedLock.textDurada}</span>
                                </div>
                                <button type="button" id="btn-unlock-forced-badge" class="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-black text-[11px] shadow transition cursor-pointer whitespace-nowrap">
                                    🔓 Desbloquejar destacada
                                </button>
                            </div>
                        ` : ''}

                        <div class="text-[10px] font-black uppercase tracking-wider text-amber-300 mb-1.5">
                            Progressives per avisos (5/5 = insígnia + bloqueig 14 dies):
                        </div>
                        <div class="space-y-2 mb-4">
                            ${progressivePenalties.map(renderProgressivePenaltyItem).join('')}
                        </div>

                        <div class="text-[10px] font-black uppercase tracking-wider text-rose-300 mb-1.5">
                            Directes (1 clic · bloqueig 7 dies, o tot el curs per El Troll):
                        </div>
                        <div class="space-y-2">
                            ${directPenalties.map(renderBadgeItem).join('')}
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

    container.querySelectorAll('.btn-adjust-warning').forEach(btn => {
        btn.addEventListener('click', () => {
            const bId = btn.getAttribute('data-warn-badge-id');
            const delta = parseInt(btn.getAttribute('data-warn-delta'), 10) || 1;
            const res = state.adjustPenaltyWarning(studentId, bId, delta);
            if (res.ok) {
                if (delta > 0) sound.playError();
                else sound.playClick();
                showManageBadgesModal(studentId);
            } else {
                alert(res.error);
            }
        });
    });

    document.getElementById('btn-unlock-forced-badge')?.addEventListener('click', () => {
        state.unlockForcedPenaltyBadge(studentId);
        sound.playSuccess();
        showManageBadgesModal(studentId);
    });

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
function showImportPuntsAulesModal() {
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
function showBulkBadgeModal() {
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
            ${specialBadges.map(b => `<option value="${b.id}" ${b.id === 'ESP_01' ? 'selected' : ''}>${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
        </optgroup>
        <optgroup label="🥇 Insígnies de Bloc i PRO (+XP)">
            ${blocBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
        </optgroup>
        <optgroup label="📘 Activitats i Reptes Curriculars (+XP)">
            ${activitatBadges.map(b => `<option value="${b.id}">${b.nom} (${b.punts > 0 ? `+${b.punts}` : b.punts} XP${b.monedes ? ` • +${b.monedes} 🪙` : ''})</option>`).join('')}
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

// Modal per consultar tots els alumnes que han aconseguit (o encara no tenen) una insígnia concreta
function openBadgeHoldersModal(badgeId, filterClasse = 'TOTES_MEUES', activeSubTab = 'holders', filterGrup = 'TOTS') {
    const badge = INSIGNIES.find(b => b.id === badgeId);
    const container = document.getElementById('modal-container');
    if (!badge || !container) return;

    const teacherClasses = state.getTeacherClasses();
    const teacherClassIds = state.getTeacherClassIds();
    const allTeacherStudents = state.students
        .filter(s => teacherClassIds.includes(s.classeId))
        .slice()
        .sort((a, b) => getSortableSurname(a).localeCompare(getSortableSurname(b), 'ca', { sensitivity: 'base' }));

    const classStudents = filterClasse === 'TOTES_MEUES'
        ? allTeacherStudents
        : allTeacherStudents.filter(s => s.classeId === filterClasse);

    const availableGrups = [...new Set(classStudents.map(s => s.grupId).filter(Boolean))].sort();
    const effectiveGrup = (filterGrup !== 'TOTS' && availableGrups.includes(filterGrup)) ? filterGrup : 'TOTS';

    const scopedStudents = effectiveGrup === 'TOTS'
        ? classStudents
        : classStudents.filter(s => s.grupId === effectiveGrup);

    const holders = scopedStudents.filter(s => state.getStudentBadges(s.id).includes(badgeId));
    const missing = scopedStudents.filter(s => !state.getStudentBadges(s.id).includes(badgeId));
    const displayList = activeSubTab === 'missing' ? missing : holders;
    const catStyle = CATEGORIES_INSIGNIA[badge.categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;

    const listHtml = displayList.length === 0 ? `
        <div class="text-center py-10 text-slate-400">
            <div class="text-3xl mb-2">${activeSubTab === 'missing' ? '🎉' : '🏅'}</div>
            <p class="text-xs font-bold text-slate-300">
                ${activeSubTab === 'missing'
                    ? 'Tots els alumnes d\'esta selecció ja tenen esta insígnia!'
                    : 'Cap alumne d\'esta selecció ha aconseguit encara esta insígnia.'}
            </p>
        </div>
    ` : displayList.map((s, i) => {
        const av = AVATARS.find(a => a.id === s.avatar) || AVATARS[0];
        const isHolder = activeSubTab === 'holders';
        return `
            <div class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition text-xs">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-[11px] font-mono text-slate-500 w-5 text-right flex-shrink-0">${i + 1}.</span>
                    <span class="text-lg flex-shrink-0">${av.icon}</span>
                    <div class="min-w-0">
                        <span class="font-bold text-white block truncate">${s.nomReal || s.alies}</span>
                        <span class="text-[10px] text-slate-400">
                            ${s.alies ? `<span class="text-blue-300">«${s.alies}»</span> • ` : ''}
                            <span class="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-bold">1r ${s.grupId ? s.grupId.replace('1', '') : ''} (${s.classeId})</span>
                        </span>
                    </div>
                </div>
                <button type="button" data-holder-student-id="${s.id}" data-holder-action="${isHolder ? 'revoke' : 'grant'}" class="btn-holder-toggle-badge px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer flex-shrink-0 ${isHolder ? 'bg-rose-950/70 hover:bg-rose-800 text-rose-300 border border-rose-700/60' : 'bg-emerald-900/70 hover:bg-emerald-700 text-emerald-200 border border-emerald-600/60'}">
                    ${isHolder ? '✕ Retirar' : '➕ Atorgar'}
                </button>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div id="modal-badge-holders-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
            <div class="bg-slate-900 border border-purple-500/50 rounded-3xl max-w-2xl w-full p-6 shadow-2xl text-slate-100 max-h-[90vh] flex flex-col">
                <!-- Capçalera -->
                <div class="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
                    <div class="flex items-center gap-3.5">
                        <div class="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-700 p-1.5 flex items-center justify-center flex-shrink-0">
                            <img src="${badge.imatge}" alt="${badge.nom}" class="w-full h-full object-contain" onerror="this.src='assets/insignies/Ins_Esp_01_Benvingut.jpg'" />
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="font-mono text-[10px] text-slate-400">${badge.id}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${catStyle.badgePill}">${catStyle.icon || '🎖️'} ${catStyle.nom}</span>
                                <span class="text-[10px] font-black text-amber-300">${badge.punts > 0 ? `+${badge.punts} XP` : `${badge.punts} XP`}</span>
                                ${badge.monedes > 0 ? `<span class="text-[10px] font-black text-yellow-300">🪙 +${badge.monedes}</span>` : ''}
                            </div>
                            <h3 class="text-lg font-black text-white mt-0.5">${badge.nom}</h3>
                            <p class="text-[11px] text-slate-400 mt-0.5">${badge.descripcio || ''}</p>
                        </div>
                    </div>
                    <button type="button" id="btn-close-badge-holders" class="text-slate-400 hover:text-white text-xl px-2 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer">✕</button>
                </div>

                <!-- Filtre per classe i grup -->
                <div class="flex flex-col gap-2.5 mb-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${teacherClasses.map(c => {
                                const cCount = allTeacherStudents.filter(s => s.classeId === c.id && state.getStudentBadges(s.id).includes(badgeId)).length;
                                return `
                                    <button type="button" data-bh-classe="${c.id}" class="btn-bh-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${filterClasse === c.id ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                                        🏫 ${c.id} (${cCount})
                                    </button>
                                `;
                            }).join('')}
                            ${teacherClasses.length > 1 ? `
                                <button type="button" data-bh-classe="TOTES_MEUES" class="btn-bh-classe px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${filterClasse === 'TOTES_MEUES' ? 'bg-purple-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}">
                                    👥 Totes (${allTeacherStudents.filter(s => state.getStudentBadges(s.id).includes(badgeId)).length})
                                </button>
                            ` : ''}
                        </div>

                        <div class="flex items-center gap-1.5">
                            <button type="button" data-bh-tab="holders" class="btn-bh-tab px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${activeSubTab === 'holders' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                ✅ La tenen (${holders.length})
                            </button>
                            <button type="button" data-bh-tab="missing" class="btn-bh-tab px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${activeSubTab === 'missing' ? 'bg-amber-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                ⏳ Pendents (${missing.length})
                            </button>
                        </div>
                    </div>

                    ${availableGrups.length > 1 ? `
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-black uppercase text-slate-400 mr-1">Grup:</span>
                            <button type="button" data-bh-grup="TOTS" class="btn-bh-grup px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${effectiveGrup === 'TOTS' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                Tots els grups
                            </button>
                            ${availableGrups.map(g => {
                                const gCount = classStudents.filter(s => s.grupId === g && state.getStudentBadges(s.id).includes(badgeId)).length;
                                return `
                                    <button type="button" data-bh-grup="${g}" class="btn-bh-grup px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${effectiveGrup === g ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
                                        1r ${g.replace('1', '')} (${gCount})
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    ` : ''}
                </div>

                <!-- Llistat d'alumnes -->
                <div class="space-y-2 overflow-y-auto flex-1 pr-1 custom-scrollbar">
                    ${listHtml}
                </div>
            </div>
        </div>
    `;

    const close = () => { container.innerHTML = ''; };
    document.getElementById('btn-close-badge-holders')?.addEventListener('click', close);
    document.getElementById('modal-badge-holders-backdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'modal-badge-holders-backdrop') close();
    });

    document.querySelectorAll('.btn-bh-classe').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, btn.getAttribute('data-bh-classe'), activeSubTab, 'TOTS');
        });
    });

    document.querySelectorAll('.btn-bh-grup').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, filterClasse, activeSubTab, btn.getAttribute('data-bh-grup'));
        });
    });

    document.querySelectorAll('.btn-bh-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.playClick();
            openBadgeHoldersModal(badgeId, filterClasse, btn.getAttribute('data-bh-tab'), effectiveGrup);
        });
    });

    document.querySelectorAll('.btn-holder-toggle-badge').forEach(btn => {
        btn.addEventListener('click', () => {
            const sId = btn.getAttribute('data-holder-student-id');
            const action = btn.getAttribute('data-holder-action');
            const isRevoke = action === 'revoke';
            if (isRevoke && !confirm(`Vols retirar la insígnia «${badge.nom}» a este alumne?`)) {
                return;
            }
            state.assignBadgeToSelectedStudents(badgeId, [sId], isRevoke);
            sound.playSuccess();
            renderAdmin();
            openBadgeHoldersModal(badgeId, filterClasse, activeSubTab, effectiveGrup);
        });
    });
}

    // -------------------------------------------------------------
    // 7.8 MODALS D'AUTENTICACIÓ I GESTIÓ
    // -------------------------------------------------------------
// Modals d'autenticació, selecció d'avatar, onboarding i gestió d'alumnat

function setupModals() {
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

function renderLoginGate() {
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

    document.getElementById('form-gate-student')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nia = document.getElementById('gate-nia').value.trim();
        const pass = document.getElementById('gate-student-pass').value.trim();
        const res = state.loginStudent(nia, pass);
        if (!res.ok) {
            const err = document.getElementById('gate-student-error');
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

    document.getElementById('form-gate-teacher')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('gate-teacher-user').value.trim();
        const pass = document.getElementById('gate-teacher-pass').value.trim();
        const res = state.enterTeacherMode(user, pass);
        if (!res.ok) {
            const err = document.getElementById('gate-teacher-error');
            if (err) {
                err.textContent = res.error || 'Usuari o contrasenya incorrectes.';
                err.classList.remove('hidden');
            }
        }
    });
}

function showLoginModal() {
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

function showOnboardingModal(student) {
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

function showAddStudentModal(defaultClasseId = null) {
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

function showBulkImportModal(defaultClasseId = null) {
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
function showEditStudentModal(studentId) {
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

function showTeacherModal() {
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

function showAvatarModal() {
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
function checkStudentLoginNews(student) {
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
function showStudentNewsModal(newsData) {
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

function checkAndShowStudentNewsModal(student) {
    if (!student) return;
    const news = checkStudentLoginNews(student);
    if (news) {
        showStudentNewsModal(news);
    }
}

// =========================================================================
// FINESTRA EMERGENT PER AL PROFESSORAT: NOVES COMPRES A LA TENDA (CIBERCOINS)
// =========================================================================
function checkAndShowTeacherPurchaseModal() {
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

    // -------------------------------------------------------------
    // 8. RENDERITZACIÓ PRINCIPAL I INICIALITZACIÓ
    // -------------------------------------------------------------
    // Exposem per a ús en consola / debug si cal
    window.state = state;
    window.sound = sound;

    function renderApp() {
        renderNavbar();
        if (!state.isAuthenticated()) {
            renderLoginGate();
            return;
        }
        switch (state.currentView) {
            case 'dashboard': renderDashboard(); break;
            case 'repte': renderRepteEngine(); break;
            case 'mecanografia': renderMecanografia(); break;
            case 'ranquing': renderRanquing(); break;
            case 'admin': renderAdmin(); break;
            case 'vitrina': renderVitrina(); break;
            case 'tenda': renderTenda(); break;
            default: renderDashboard(); break;
        }
    }

    // Subscriure renderització a canvis d'estat
    state.subscribe(() => renderApp());

    // Inicialització
    setupModals();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            renderApp();
            if (state.currentStudent && !state.isTeacherMode && !state.previewStudent) {
                setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 600);
            }
        });
    } else {
        renderApp();
        if (state.currentStudent && !state.isTeacherMode && !state.previewStudent) {
            setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 600);
        }
    }
})();
