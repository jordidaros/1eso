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
    { id: 'robot-1', icon: '🤖', nom: 'CiberBot' },
    { id: 'fox-1', icon: '🦊', nom: 'Guilla Àgil' },
    { id: 'rocket-1', icon: '🚀', nom: 'Coet Espacial' },
    { id: 'owl-1', icon: '🦉', nom: 'Mussol Savi' },
    { id: 'cat-1', icon: '🐱', nom: 'Gat Còsmic' },
    { id: 'dragon-1', icon: '🐉', nom: 'Drac Digital' },
    { id: 'star-1', icon: '⭐', nom: 'Estrela Ninja' },
    { id: 'gamer-1', icon: '🎮', nom: 'Pixel Gamer' }
];

export const DEFAULT_STUDENTS = [
    // Alumne de Prova per a test i revisió del sistema
    { 
        id: 's-test-01', nomReal: 'Usuari de Prova', nia: '10829999', password: 'ies1234', pin: '1234', alies: 'TesterPro', classeId: 'BCE', grupId: '1B', avatar: 'robot-1', onboardingCompletat: true, 
        punts: 825, punts_aules: 550,
        insignies: ['B1_OK', 'B1_PRO', 'ESP_01', 'ESP_02', 'ESP_03', 'ESP_13'],
        insigniaDestacada: 'ESP_13',
        mecaStats: { maxLevel: 5, records: { 'mec-1': { maxPpm: 42, bestPrecisio: 98, completions: 3 } } }
    },
    // Classe BCE (Professor: Jordi Daròs)
    { 
        id: 's-b-01', nomReal: 'Àlex Martínez Soler', nia: '10821001', password: 'ies1234', pin: '1234', alies: 'CiberÀlex', classeId: 'BCE', grupId: '1B', avatar: 'robot-1', onboardingCompletat: true, punts: 450,
        mecaStats: {
            maxLevel: 4,
            records: {
                'mec-1': { maxPpm: 38, bestPrecisio: 97, completions: 3 },
                'mec-2': { maxPpm: 35, bestPrecisio: 95, completions: 2 },
                'mec-3': { maxPpm: 32, bestPrecisio: 92, completions: 1 },
                'mec-4': { maxPpm: 29, bestPrecisio: 91, completions: 1 }
            }
        }
    },
    { 
        id: 's-b-02', nomReal: 'Martina Gómez Beltrán', nia: '10821002', password: 'ies1234', pin: '1234', alies: 'Neomartina', classeId: 'BCE', grupId: '1B', avatar: 'cat-1', onboardingCompletat: true, punts: 380,
        mecaStats: {
            maxLevel: 3,
            records: {
                'mec-1': { maxPpm: 32, bestPrecisio: 94, completions: 2 },
                'mec-2': { maxPpm: 28, bestPrecisio: 93, completions: 1 },
                'mec-3': { maxPpm: 26, bestPrecisio: 90, completions: 1 }
            }
        }
    },
    { 
        id: 's-c-01', nomReal: 'Lucas Romero Cardona', nia: '10821003', password: 'ies1234', pin: '1234', alies: 'LucasByte', classeId: 'BCE', grupId: '1C', avatar: 'rocket-1', onboardingCompletat: true, punts: 520,
        mecaStats: {
            maxLevel: 6,
            records: {
                'mec-1': { maxPpm: 45, bestPrecisio: 98, completions: 4 },
                'mec-2': { maxPpm: 42, bestPrecisio: 96, completions: 3 },
                'mec-3': { maxPpm: 39, bestPrecisio: 95, completions: 2 },
                'mec-4': { maxPpm: 36, bestPrecisio: 93, completions: 2 },
                'mec-5': { maxPpm: 34, bestPrecisio: 91, completions: 1 },
                'mec-6': { maxPpm: 31, bestPrecisio: 90, completions: 1 }
            }
        }
    },
    { 
        id: 's-c-02', nomReal: 'Sara Vicent Franch', nia: '10821004', password: 'ies1234', pin: '1234', alies: 'SaraPixel', classeId: 'BCE', grupId: '1C', avatar: 'star-1', onboardingCompletat: true, punts: 490,
        mecaStats: {
            maxLevel: 5,
            records: {
                'mec-1': { maxPpm: 41, bestPrecisio: 99, completions: 3 },
                'mec-2': { maxPpm: 39, bestPrecisio: 98, completions: 2 },
                'mec-3': { maxPpm: 37, bestPrecisio: 97, completions: 2 },
                'mec-4': { maxPpm: 34, bestPrecisio: 96, completions: 1 },
                'mec-5': { maxPpm: 32, bestPrecisio: 95, completions: 1 }
            }
        }
    },
    { 
        id: 's-e-01', nomReal: 'Marc Sebastià Pitarch', nia: '10821005', password: 'ies1234', pin: '1234', alies: 'MarcCode', classeId: 'BCE', grupId: '1E', avatar: 'dragon-1', onboardingCompletat: true, punts: 310,
        mecaStats: {
            maxLevel: 2,
            records: {
                'mec-1': { maxPpm: 26, bestPrecisio: 91, completions: 1 },
                'mec-2': { maxPpm: 24, bestPrecisio: 89, completions: 1 }
            }
        }
    },
    // Alumne nou d'exemple per a provar el primer accés (Onboarding: establir àlies i avatar)
    { 
        id: 's-b-03', nomReal: 'Joan Ferrandis Ortells', nia: '10821099', password: 'ies1234', pin: '1234', alies: '', classeId: 'BCE', grupId: '1B', avatar: 'robot-1', onboardingCompletat: false, punts: 0,
        mecaStats: { maxLevel: 0, records: {} }
    },
    
    // Classe FG (Professor: Jordi Daròs)
    { 
        id: 's-f-01', nomReal: 'Aina Miralles Valls', nia: '10821006', password: 'ies1234', pin: '1234', alies: 'AinaBit', classeId: 'FG', grupId: '1F', avatar: 'fox-1', onboardingCompletat: true, punts: 600,
        mecaStats: {
            maxLevel: 7,
            records: {
                'mec-1': { maxPpm: 52, bestPrecisio: 100, completions: 5 },
                'mec-2': { maxPpm: 48, bestPrecisio: 99, completions: 3 },
                'mec-3': { maxPpm: 46, bestPrecisio: 97, completions: 2 },
                'mec-4': { maxPpm: 43, bestPrecisio: 96, completions: 2 },
                'mec-5': { maxPpm: 40, bestPrecisio: 94, completions: 1 },
                'mec-6': { maxPpm: 38, bestPrecisio: 93, completions: 1 },
                'mec-7': { maxPpm: 35, bestPrecisio: 92, completions: 1 }
            }
        }
    },
    { 
        id: 's-f-02', nomReal: 'Pau Fenollosa Bel', nia: '10821007', password: 'ies1234', pin: '1234', alies: 'PauWeb', classeId: 'FG', grupId: '1F', avatar: 'gamer-1', onboardingCompletat: true, punts: 430,
        mecaStats: {
            maxLevel: 4,
            records: {
                'mec-1': { maxPpm: 40, bestPrecisio: 93, completions: 2 },
                'mec-2': { maxPpm: 37, bestPrecisio: 92, completions: 2 },
                'mec-3': { maxPpm: 34, bestPrecisio: 90, completions: 1 },
                'mec-4': { maxPpm: 31, bestPrecisio: 88, completions: 1 }
            }
        }
    },
    { 
        id: 's-g-01', nomReal: 'Laia Arnau Nebot', nia: '10821008', password: 'ies1234', pin: '1234', alies: 'LaiaWifi', classeId: 'FG', grupId: '1G', avatar: 'owl-1', onboardingCompletat: true, punts: 510,
        mecaStats: {
            maxLevel: 5,
            records: {
                'mec-1': { maxPpm: 43, bestPrecisio: 100, completions: 4 },
                'mec-2': { maxPpm: 40, bestPrecisio: 99, completions: 3 },
                'mec-3': { maxPpm: 38, bestPrecisio: 98, completions: 2 },
                'mec-4': { maxPpm: 36, bestPrecisio: 97, completions: 1 },
                'mec-5': { maxPpm: 33, bestPrecisio: 96, completions: 1 }
            }
        }
    },
    { 
        id: 's-g-02', nomReal: 'Sergi Forner Roig', nia: '10821009', password: 'ies1234', pin: '1234', alies: 'SergiChip', classeId: 'FG', grupId: '1G', avatar: 'robot-1', onboardingCompletat: true, punts: 290,
        mecaStats: {
            maxLevel: 2,
            records: {
                'mec-1': { maxPpm: 27, bestPrecisio: 89, completions: 1 },
                'mec-2': { maxPpm: 23, bestPrecisio: 87, completions: 1 }
            }
        }
    },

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
