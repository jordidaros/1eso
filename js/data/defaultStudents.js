// Estructura base de classes, grups i avatars de la plataforma
// Nota de privadesa (RGPD): totes les dades reals d'alumnat i credencials docents
// es gestionen exclusivament a Supabase i MAI es guarden dins del codi públic.

export const DEFAULT_TEACHERS = [
    {
        id: 'jordi',
        username: 'jordi',
        nom: 'Jordi Daròs',
        classes: ['BCE', 'FG'],
        icon: '👨‍🏫'
    },
    {
        id: 'alfonso',
        username: 'alfonso',
        nom: 'Alfonso',
        classes: ['AD'],
        icon: '👨‍🏫'
    },
    {
        id: 'admin',
        username: 'admin',
        nom: 'Administrador (Totes les classes)',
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

// Buit per privadesa: tot l'alumnat i les seues insígnies provenen exclusivament de Supabase
export const OFFICIAL_FG_BADGES = [];
export const OFFICIAL_BCE_BADGES = [];
export const DEFAULT_STUDENTS = [];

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
