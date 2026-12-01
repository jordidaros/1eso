// Dades inicials d'alumnes, professors i classes per a provar i usar la plataforma

export const DEFAULT_TEACHERS = [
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

export const DEFAULT_CLASSES = [
    { id: 'BCE', nom: 'Classe B - C - E', professor: 'Jordi Daròs', grups: ['1B', '1C', '1E'] },
    { id: 'FG', nom: 'Classe F - G', professor: 'Jordi Daròs', grups: ['1F', '1G'] },
    { id: 'AD', nom: 'Classe A - D', professor: 'Alfonso', grups: ['1A', '1D'] }
];

export const DEFAULT_GRUPS = [
    { id: '1B', classeId: 'BCE', nom: '1r ESO B' },
    { id: '1C', classeId: 'BCE', nom: '1r ESO C' },
    { id: '1E', classeId: 'BCE', nom: '1r ESO E' },
    { id: '1F', classeId: 'FG', nom: '1r ESO F' },
    { id: '1G', classeId: 'FG', nom: '1r ESO G' },
    { id: '1A', classeId: 'AD', nom: '1r ESO A' },
    { id: '1D', classeId: 'AD', nom: '1r ESO D' }
];

export const AVATARS = [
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
export const OFFICIAL_FG_BADGES = [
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
export const OFFICIAL_BCE_BADGES = [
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

export const DEFAULT_STUDENTS = [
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
export function calculateMecaSummary(student) {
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
