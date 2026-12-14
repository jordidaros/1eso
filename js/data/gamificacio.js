// Sistema de Gamificació: Nivells (1 a 12), Insígnies i Càlcul de Progrés XP
// Taller de Relacions Digitals Responsables (1r ESO) - IES Benigasló

/**
 * Escala Oficial de 12 Nivells adaptables
 * Els nivells 1 a 4 es mantenen estrictament blindats per a respectar l'estat actual de l'alumnat.
 */
export const NIVELLS = [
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
export const CATEGORIES_INSIGNIA = {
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
export const INSIGNIES = [
    // 💎 Màxim Guardó: Trofeu Platí (100% Insígnies Actives)
    { id: 'TROFEU_PLATI', nom: 'Trofeu Platí (100%)', categoria: 'PLATINUM', punts: 0, monedes: 3, imatge: 'assets/insignies/Ins_Trofeu_Plati.jpg', descripcio: 'Atorgada automàticament a l\'alumnat que aconseguisca el 100% dels mèrits actius del curs: 10 de Bloc, 28 de Reptes Curriculars, 12 de Nivell, les Especials actives i almenys la Medalla d\'Or al Kahoot. Recompensa: 3 CiberCoins.' },

    // Bloc 1: Activitats Aules i Web
    { id: 'B1_R0', nom: 'B1 - Tour Virtual', categoria: 'ACTIVITAT', punts: 25, monedes: 0, imatge: 'assets/insignies/Ins_B1_R0_TourVirtual.jpg', descripcio: 'Atorgada en completar el Tour Virtual interactiu i descobrir el funcionament de la plataforma web. Aporta 25 punts d\'experiència (XP).' },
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
    { id: 'B1_FINAL', nom: 'B1 - Escape Room', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B1_Final_EscapeRoom.jpg', descripcio: 'Atorgada en resoldre amb èxit totes les fases de l\'Escape Room digital del Bloc 1 (Identitat Digital) a la web. Aporta 50 punts d\'experiència (XP).' },

    // Bloc 2: Tasques i Reptes d'Aules (Word / Pràctica)
    { id: 'B2_R1', nom: 'B2 - Estructurador Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R1.jpg', descripcio: 'Atorgada en completar i superar el Repte 1 (Estructura bàsica i introducció) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R2', nom: 'B2 - Tècnic de Hardware', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R2.jpg', descripcio: 'Atorgada en completar i superar el Repte 2 (Hardware i perifèrics) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R3', nom: 'B2 - Especialista en Software', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R3.jpg', descripcio: 'Atorgada en completar i superar el Repte 3 (Software i sistemes operatius) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R4', nom: 'B2 - Enginyer de Xarxes', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R4.jpg', descripcio: 'Atorgada en completar i superar el Repte 4 (Xarxes i connexió a internet) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R5', nom: 'B2 - Ciutadà Digital', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R5.jpg', descripcio: 'Atorgada en completar i superar el Repte 5 (Societat digital: bretxa digital i obsolescència) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R6', nom: 'B2 - Expert en Bytes', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R6.jpg', descripcio: 'Atorgada en completar i superar el Repte 6 (Apartats addicionals: ergonomia i unitats de mesura) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },
    { id: 'B2_R7', nom: 'B2 - Crític Tecnològic', categoria: 'ACTIVITAT', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_B2R7.jpg', descripcio: 'Atorgada en completar i superar el Repte 7 (Comentari personal i entrega final) del Bloc 2 (Dispositius Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 50 punts d\'experiència (XP).' },

    // Bloc 3: Pràctiques de Buscadors Web a Aules
    { id: 'B3_P1', nom: 'B3 - Rastrejador Web', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P1.jpg', descripcio: 'Atorgada en completar i superar la pràctica 1 (Buscar i guardar informació) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P2', nom: 'B3 - Detectiu Disney', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P2.jpg', descripcio: 'Atorgada en completar i superar la pràctica 2 (Búsquedes web: Disney) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P3', nom: 'B3 - Historiador Digital', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P3.jpg', descripcio: 'Atorgada en completar i superar la pràctica 3 (Búsquedes encadenades: 1945) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B3_P4', nom: 'B3 - Valler Expert', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B3_P4.jpg', descripcio: 'Atorgada en completar i superar la pràctica 4 (Coneix La Vall) del Bloc 3 (Buscadors Web) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },

    // Bloc 4: Tasques de Presentacions Digitals a Aules
    { id: 'B4_P1', nom: 'B4 - Creador de Meravelles', categoria: 'ACTIVITAT', punts: 100, monedes: 0, imatge: 'assets/insignies/Ins_B4_P1_CreadorMeravelles.jpg', descripcio: 'Atorgada en completar i superar la pràctica 1 (Les Meravelles del Món) del Bloc 4 (Presentacions Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 100 punts d\'experiència (XP).' },
    { id: 'B4_P2', nom: 'B4 - Director Creatiu', categoria: 'ACTIVITAT', punts: 300, monedes: 0, imatge: 'assets/insignies/Ins_B4_P2_DirectorCreatiu.jpg', descripcio: 'Atorgada en completar i superar el treball individual (Presentació pròpia) del Bloc 4 (Presentacions Digitals) a Aules amb una qualificació igual o superior a 5. Aporta 300 punts d\'experiència (XP).' },

    // Bloc 5: Tasques de Pensament Computacional i Programació a Aules
    { id: 'B5_P1', nom: 'B5 - Enginyer de Blocs', categoria: 'ACTIVITAT', punts: 300, monedes: 0, imatge: 'assets/insignies/Ins_B5_P1_EnginyerBlocs.jpg', descripcio: 'Atorgada en completar i superar els reptes de programació a Code.org del Bloc 5 (Pensament Computacional i Programació) amb una qualificació igual o superior a 5. Aporta 300 punts d\'experiència (XP).' },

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
    { id: 'ESP_01', nom: 'ESP - Benvingut', categoria: 'ESPECIAL', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Esp_01_Benvingut.jpg', descripcio: 'Insígnia especial atorgada per la primera connexió i exploració inicial de la plataforma del curs.' },
    { id: 'ESP_02', nom: 'ESP - Mentor Digital', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_02_MentorDigital.jpg', descripcio: 'Insígnia especial atorgada quan l\'alumnat ajuda regularment i de manera solidària als companys a fer les tasques una vegada ha acabat la seua faena. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_03', nom: 'ESP - Velocista Digital', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_03_VelocistaDigital.jpg', descripcio: 'Insígnia especial atorgada quan l\'alumnat acaba regularment les tasques de forma ràpida, autònoma i amb un nivell excel·lent de qualitat i cura. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_04', nom: 'ESP - Explorador de Recursos', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_04_ExploradorRecursos.jpg', descripcio: 'Insígnia especial: Si has vist este missatge has d\'avisar al professor per tal que t\'assigne la insígnia «Explorador de recursos». Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP) i, a més, si eres el primer de la teua classe a descobrir-ho, una CiberCoin extra!' },
    { id: 'ESP_05', nom: 'ESP - Debugger', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_05_Debugger.jpg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que detecte, diagnostique o comunique alguna errada als materials i recursos utilitzats durant el curs. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP) i, a més, els 5 primers alumnes de cada classe a reportar una errada s\'emportaran 1 CiberCoin extra cadascun!' },
    { id: 'ESP_06', nom: 'ESP - Guardonat en Equip', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_06_GuardonatEquip.jpg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que en les tasques realitzades en equip demostre un treball cooperatiu exemplar, respectuós i coordinat. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_07', nom: 'ESP - Superador', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_07_Superador.jpg', descripcio: 'Insígnia especial atorgada quan l\'alumnat fa i supera una tasca opcional proposada a classe, demostrant constància i superació. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_08', nom: 'ESP - Visitant TIC', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_08_VisitantTIC.jpg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que realitze la visita formativa al Museu de la Informàtica de la UPV. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_09', nom: 'ESP - Scratcher', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_09_Scratcher.jpg', descripcio: 'Insígnia especial atorgada pel professorat a l\'alumnat que realitze el taller d\'Scratch (a l\'excursió planificada a la UPV o a l\'aula en cas de no fer-se l\'eixida). Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_10', nom: 'ESP - Investigador Expert', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_10_InvestigadorExpert.jpg', descripcio: 'Insígnia especial atorgada a l\'alumnat que siga capaç de trobar sense ajuda la resposta a la pregunta 1 o a la pregunta 7 de la pràctica «Coneix La Vall» durant el Bloc de Buscadors Web. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP). A més, hi ha 2 CiberCoins en joc per classe: 1 per al primer que responga la pregunta 1 i 1 per al primer que responga la 7 sense ajuda.' },
    { id: 'ESP_11', nom: 'ESP - Presentador', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_11_Presentador.jpg', descripcio: 'Insígnia especial atorgada a l\'alumnat que realitze una exposició oral clara, entenedora i de bon nivell davant la resta de la classe durant el Bloc de Presentacions Digitals. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_12', nom: 'ESP - Busca-Paraules', categoria: 'ESPECIAL', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_12_BuscaParaules.jpg', descripcio: 'Insígnia especial atorgada quan l\'alumnat resol i entrega la tasca opcional de la sopa de lletres de conceptes digitals. Rebre aquesta insígnia implica guanyar 50 punts d\'experiència (XP).' },
    { id: 'ESP_13', nom: 'ESP - Ciberciutadà Exemplar', categoria: 'ESPECIAL', activa: false, punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Esp_13_CiberciutadaExemplar.jpg', descripcio: 'Insígnia especial de convivència positiva atorgada a l\'alumnat que finalitze el trimestre o el curs sense cap avís ni insígnia negativa a l\'aula. Aporta 50 punts d\'experiència (XP).' },
    // Gimnàs de Mecanografia (Automàtiques)
    { id: 'MEC_01', nom: 'MECA - Mecanògraf Bronze', categoria: 'MECANOGRAFIA', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Mec_01_Bronze.jpg', descripcio: 'Insígnia atorgada automàticament en completar els Blocs 1, 2 i 3 (lliçons 1 a 15) del Gimnàs de Mecanografia, dominant totes les lletres del teclat.' },
    { id: 'MEC_02', nom: 'MECA - Mecanògraf Plata', categoria: 'MECANOGRAFIA', punts: 0, monedes: 0, imatge: 'assets/insignies/Ins_Mec_02_Plata.jpg', descripcio: 'Insígnia atorgada automàticament en completar el Bloc 4 (lliçons 1 a 20) del Gimnàs de Mecanografia, dominant majúscules, accents valencians, puntuació i nombres.' },
    { id: 'MEC_03', nom: 'MECA - Mestre del Teclat', categoria: 'MECANOGRAFIA', punts: 0, monedes: 1, imatge: 'assets/insignies/Ins_Mec_03_Or.jpg', descripcio: 'Insígnia d\'excel·lència atorgada automàticament en completar les 25 lliçons del Gimnàs de Mecanografia (Bloc 5 inclòs). Recompensa: 1 CiberCoin!' },
    { id: 'MEC_04', nom: 'MECA - Precisió Quirúrgica', categoria: 'MECANOGRAFIA', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Mec_04_PrecisioQuirurgica.jpg', descripcio: 'Insígnia de mecanografia atorgada automàticament en completar les 3 fases d\'una lliçó dels Blocs 4 o 5 (lliçons 16 a 25, amb tot el teclat) amb 0 errades reals i una velocitat mitjana mínima de 25 PPM. Aporta 50 XP i, a més, el primer alumne de cada classe a aconseguir-la guanya 1 CiberCoin extra!' },
    { id: 'MEC_05', nom: 'MECA - Dit de Llamp', categoria: 'MECANOGRAFIA', punts: 50, monedes: 0, imatge: 'assets/insignies/Ins_Mec_05_DitDeLlamp.jpg', descripcio: 'Insígnia de mecanografia atorgada automàticament en superar les 3 fases d\'una lliçó dels Blocs 4 o 5 (lliçons 16 a 25, amb tot el teclat) amb una velocitat mitjana igual o superior a 40 PPM i una precisió mínima del 95%. Aporta 50 XP i, a més, el primer alumne de cada classe a aconseguir-la guanya 1 CiberCoin extra!' },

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
export function getLevelForXP(totalXP = 0) {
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
export function getBadgeCategoryStyle(categoria) {
    return CATEGORIES_INSIGNIA[categoria] || CATEGORIES_INSIGNIA.ACTIVITAT;
}

/**
 * Retorna la informació d'una insígnia pel seu identificador
 */
export function getBadgeById(id) {
    if (!id) return null;
    return INSIGNIES.find(b => b.id === id) || null;
}

/**
 * Llista oficial de les 28 Tasques i Reptes Curriculars (Blocs 1 a 5)
 * Utilitzada per al seguiment de tasques de l'alumnat i la matriu d'aula docent
 */
export const CURRICULAR_TASKS = INSIGNIES.filter(b => b.categoria === 'ACTIVITAT').map(b => {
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
 * Llista oficial d'Activitats Opcionals del Curs (sense penalització en roig)
 * De moment inclou: Joc de Programació (Bloc 1 -> ESP_07 Superador) i els 5 Blocs del Gimnàs de Mecanografia
 */
export const OPTIONAL_TASKS = [
    {
        id: 'OPT_B1_JOC',
        tipus: 'insignia',
        badgeId: 'ESP_07',
        nom: 'B1 - Joc de Programació',
        short: 'Joc B1',
        bloc: 'Bloc 1: Opcional',
        blocCurt: 'B1',
        xp: 50,
        passadaPerDefecte: true,
        descripcio: 'Activitat opcional del Bloc 1 (Joc de Programació) que atorga la insígnia especial «ESP - Superador» (+50 XP).'
    },
    {
        id: 'OPT_MEC_B1',
        tipus: 'mecanografia',
        mecaBloc: 1,
        mecaRang: [1, 5],
        nom: 'Meca Bloc 1: Fila Guia',
        short: 'Meca B1',
        bloc: 'Gimnàs Mecanografia',
        blocCurt: 'M1',
        xp: 75,
        passadaPerDefecte: false,
        descripcio: 'Lliçons 1 a 5 del Gimnàs de Mecanografia (Fila Guia · 5×15 = 75 XP).'
    },
    {
        id: 'OPT_MEC_B2',
        tipus: 'mecanografia',
        mecaBloc: 2,
        mecaRang: [6, 10],
        nom: 'Meca Bloc 2: Fila Superior',
        short: 'Meca B2',
        bloc: 'Gimnàs Mecanografia',
        blocCurt: 'M2',
        xp: 75,
        passadaPerDefecte: false,
        descripcio: 'Lliçons 6 a 10 del Gimnàs de Mecanografia (Fila Superior · 5×15 = 75 XP).'
    },
    {
        id: 'OPT_MEC_B3',
        tipus: 'mecanografia',
        mecaBloc: 3,
        mecaRang: [11, 15],
        nom: 'Meca Bloc 3: Fila Inferior',
        short: 'Meca B3',
        bloc: 'Gimnàs Mecanografia',
        blocCurt: 'M3',
        xp: 75,
        passadaPerDefecte: false,
        descripcio: 'Lliçons 11 a 15 del Gimnàs de Mecanografia (Fila Inferior · 75 XP + 🥉 Mecanògraf Bronze).'
    },
    {
        id: 'OPT_MEC_B4',
        tipus: 'mecanografia',
        mecaBloc: 4,
        mecaRang: [16, 20],
        nom: 'Meca Bloc 4: Domini Tècnic',
        short: 'Meca B4',
        bloc: 'Gimnàs Mecanografia',
        blocCurt: 'M4',
        xp: 125,
        passadaPerDefecte: false,
        descripcio: 'Lliçons 16 a 20 del Gimnàs de Mecanografia (Tot el teclat · 125 XP + 🥈 Mecanògraf Plata).'
    },
    {
        id: 'OPT_MEC_B5',
        tipus: 'mecanografia',
        mecaBloc: 5,
        mecaRang: [21, 25],
        nom: 'Meca Bloc 5: Textos Reals',
        short: 'Meca B5',
        bloc: 'Gimnàs Mecanografia',
        blocCurt: 'M5',
        xp: 150,
        passadaPerDefecte: false,
        descripcio: 'Lliçons 21 a 25 del Gimnàs de Mecanografia (Textos Reals · 150 XP + 🏆 Mestre del Teclat + 1 🪙).'
    }
];

/**
 * Utilitat d'ordenació per cognom (estàndard acadèmic Ítaca / Aules)
 * Converteix "Nom Cognom1 Cognom2" en "Cognom1 Cognom2, Nom"
 */
export function getSortableSurname(studentOrName) {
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



