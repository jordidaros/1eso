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
        nom: 'Apagat',
        minXP: 0,
        nextXP: 100,
        imatge: 'assets/insignies/Ins_Nivell_01_Apagat.jpg',
        emblema: '🔴',
        color: 'text-slate-400',
        colorBadge: 'bg-slate-900 border-slate-700 text-slate-300',
        descripcio: 'El dispositiu encara no s\'ha iniciat.'
    },
    {
        nivell: 2,
        codi: 'N2',
        nom: 'Encés',
        minXP: 100,
        nextXP: 300,
        imatge: 'assets/insignies/Ins_Nivell_02_Encés.jpg',
        emblema: '🟡',
        color: 'text-yellow-400',
        colorBadge: 'bg-yellow-950/50 border-yellow-700/60 text-yellow-300',
        descripcio: 'Primers passos al món digital.'
    },
    {
        nivell: 3,
        codi: 'N3',
        nom: 'Usuari',
        minXP: 300,
        nextXP: 600,
        imatge: 'assets/insignies/Ins_Nivell_03_Usuari.jpg',
        emblema: '🟢',
        color: 'text-emerald-400',
        colorBadge: 'bg-emerald-950/50 border-emerald-700/60 text-emerald-300',
        descripcio: 'Maneig autònom de les eines bàsiques de classe.'
    },
    {
        nivell: 4,
        codi: 'N4',
        nom: 'Explorador de carpetes',
        minXP: 600,
        nextXP: 900,
        imatge: 'assets/insignies/Ins_Nivell_04_ExploradorCarpetes.jpg',
        emblema: '📁',
        color: 'text-blue-400',
        colorBadge: 'bg-blue-950/50 border-blue-700/60 text-blue-300',
        descripcio: 'Organització impecable al núvol (OneDrive) i l\'ordinador.'
    },
    {
        nivell: 5,
        codi: 'N5',
        nom: 'Programeta',
        minXP: 900,
        nextXP: 1200,
        imatge: 'assets/insignies/Ins_Nivell_05_Programeta.jpg',
        emblema: '💻',
        color: 'text-cyan-400',
        colorBadge: 'bg-cyan-950/50 border-cyan-700/60 text-cyan-300',
        descripcio: 'Comprensió de com funcionen les aplicacions per dins.'
    },
    {
        nivell: 6,
        codi: 'N6',
        nom: 'Admin Local',
        minXP: 1200,
        nextXP: 1550,
        imatge: 'assets/insignies/Ins_Nivell_06_AdminLocal.jpg',
        emblema: '🛡️',
        color: 'text-indigo-400',
        colorBadge: 'bg-indigo-950/50 border-indigo-700/60 text-indigo-300',
        descripcio: 'Control dels dispositius, permisos i perifèrics.'
    },
    {
        nivell: 7,
        codi: 'N7',
        nom: 'Superusuari',
        minXP: 1550,
        nextXP: 1900,
        imatge: 'assets/insignies/Ins_Nivell_07_Superusuari.jpg',
        emblema: '⚡',
        color: 'text-purple-400',
        colorBadge: 'bg-purple-950/50 border-purple-700/60 text-purple-300',
        descripcio: 'Velocitat, eficàcia i domini complet de l\'entorn TIC.'
    },
    {
        nivell: 8,
        codi: 'N8',
        nom: 'Hacker ètic',
        minXP: 1900,
        nextXP: 2250,
        imatge: 'assets/insignies/Ins_Nivell_08_HackerEtic.jpg',
        emblema: '🕵️',
        color: 'text-pink-400',
        colorBadge: 'bg-pink-950/50 border-pink-700/60 text-pink-300',
        descripcio: 'Utilització de la ciberseguretat per a ajudar i protegir.'
    },
    {
        nivell: 9,
        codi: 'N9',
        nom: 'Mestre del Codi',
        minXP: 2250,
        nextXP: 2600,
        imatge: 'assets/insignies/Ins_Nivell_09_MestreDelCodi.jpg',
        emblema: '👑',
        color: 'text-amber-400',
        colorBadge: 'bg-amber-950/50 border-amber-700/60 text-amber-300',
        descripcio: 'Creació de projectes propis de programació i algorismes.'
    },
    {
        nivell: 10,
        codi: 'N10',
        nom: 'Arquitecte de Sistemes',
        minXP: 2600,
        nextXP: 2950,
        imatge: 'assets/insignies/Ins_Nivell_09_MestreDelCodi.jpg',
        emblema: '🏛️',
        color: 'text-teal-400',
        colorBadge: 'bg-teal-950/50 border-teal-700/60 text-teal-300',
        descripcio: 'Disseny d\'estructures complexes, xarxes i fluxos digitals.'
    },
    {
        nivell: 11,
        codi: 'N11',
        nom: 'Ciberguardià Digital',
        minXP: 2950,
        nextXP: 3300,
        imatge: 'assets/insignies/Ins_Nivell_09_MestreDelCodi.jpg',
        emblema: '🛡️✨',
        color: 'text-violet-400',
        colorBadge: 'bg-violet-950/50 border-violet-700/60 text-violet-300',
        descripcio: 'Líder en responsabilitat, seguretat i bones pràctiques a la xarxa.'
    },
    {
        nivell: 12,
        codi: 'N12',
        nom: 'Llegenda Digital',
        minXP: 3300,
        nextXP: null,
        imatge: 'assets/insignies/Ins_Nivell_09_MestreDelCodi.jpg',
        emblema: '🌌',
        color: 'text-fuchsia-400',
        colorBadge: 'bg-fuchsia-950/50 border-fuchsia-600/70 text-fuchsia-200 animate-pulse',
        descripcio: 'Màxim nivell d\'excel·lència i trajectòria en tot 1r d\'ESO.'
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
    // Bloc 1: Activitats Aules
    { id: 'B1_R0', nom: 'Tour Virtual', categoria: 'ACTIVITAT', punts: 25, imatge: 'assets/insignies/Ins_Act_06_Connectat.jpg', descripcio: 'Exploració i reconeixement de la nova plataforma.' },
    { id: 'B1_FINAL', nom: 'Escape Room B1', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Act_12_TestSuperat.jpg', descripcio: 'Superació amb èxit de les 4 fases de l\'Escape Room digital.' },
    { id: 'B1_A1', nom: 'Envia Imatge', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_01_Mailer.jpg', descripcio: 'Enviament d\'imatges per correu d\'estudiant.' },
    { id: 'B1_A2', nom: 'Penja Imatge', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_02_Auler.jpg', descripcio: 'Pujada de tasques multimèdia a Aules.' },
    { id: 'B1_A3', nom: 'Canvia Perfil', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_03_Perfilat.jpg', descripcio: 'Configuració inicial del perfil d\'usuari.' },
    { id: 'B1_A4', nom: 'Carpetes OneDrive', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_04_OneDriver.jpg', descripcio: 'Estructuració ordenada de carpetes al núvol.' },
    { id: 'B1_A5', nom: 'Horari Digital', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_05_HorariDigital.jpg', descripcio: 'Creació de taules d\'horari escolar a Word.' },
    { id: 'B1_A6', nom: 'Connecta Aules-Microsoft', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_06_Connectat.jpg', descripcio: 'Enllaç del compte educatiu GVA amb Aules.' },
    { id: 'B1_A7', nom: 'Avatar Creat', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_07_AvatarCreat.jpg', descripcio: 'Disseny d\'un avatar representatiu i segur.' },
    { id: 'B1_A8', nom: 'Conceptes Identitat', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_08_Investigador.jpg', descripcio: 'Diferenciació d\'empremta i reputació digital.' },
    { id: 'B1_A9', nom: 'Cibersegur (Vídeo Virgínia)', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_09_Cibersegur.jpg', descripcio: 'Prevenció de fraus i privadesa a xarxes.' },
    { id: 'B1_A10', nom: 'Netiquetat', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_10_Netiquetat.jpg', descripcio: 'Bones normes de convivència a la xarxa.' },
    { id: 'B1_A11', nom: 'Influencer Responsable', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_11_Influencer.jpg', descripcio: 'Anàlisi crítica dels missatges dels creadors.' },
    { id: 'B1_A12', nom: 'Test B1 Superat', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_Act_12_TestSuperat.jpg', descripcio: 'Avaluació oficial del Bloc 1 superada.' },

    // Bloc 2: Tasques i Reptes d'Aules (Word / Pràctica)
    { id: 'B2_R1', nom: 'Repte 1 - Estructura Bàsica', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R1.png', descripcio: 'Informàtica, ordinador i dispositius digitals.' },
    { id: 'B2_R2', nom: 'Repte 2 - Hardware', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R2.png', descripcio: 'Components interns i perifèrics d\'un ordinador.' },
    { id: 'B2_R3', nom: 'Repte 3 - Software', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R3.png', descripcio: 'Sistemes operatius, fitxers i aplicacions.' },
    { id: 'B2_R4', nom: 'Repte 4 - Xarxes', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R4.png', descripcio: 'Internet, routers, adreces IP i connexions.' },
    { id: 'B2_R5', nom: 'Repte 5 - Societat Digital', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R5.png', descripcio: 'Obsolescència programada i petjada ecològica.' },
    { id: 'B2_R6', nom: 'Repte 6 - Info Extra', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R6.png', descripcio: 'Curiositats i avanços tecnològics.' },
    { id: 'B2_R7', nom: 'Repte 7 - Comentari Personal', categoria: 'ACTIVITAT', punts: 50, imatge: 'assets/insignies/Ins_B2R7.png', descripcio: 'Reflexió sobre el futur de la tecnologia.' },

    // Bloc 3: Pràctiques de Busca a Aules
    { id: 'B3_P1', nom: 'Com Buscar', categoria: 'ACTIVITAT', punts: 100, imatge: 'assets/insignies/Ins_B3_P1.jpg', descripcio: 'Buscadors avançats i filtres de busca.' },
    { id: 'B3_P2', nom: 'Disney', categoria: 'ACTIVITAT', punts: 100, imatge: 'assets/insignies/Ins_B3_P2.jpg', descripcio: 'Busca guiada de fonts d\'informació.' },
    { id: 'B3_P3', nom: '1945', categoria: 'ACTIVITAT', punts: 100, imatge: 'assets/insignies/Ins_B3_P3.jpg', descripcio: 'Verificació històrica i fiabilitat de dades.' },
    { id: 'B3_P4', nom: 'Coneix La Vall', categoria: 'ACTIVITAT', punts: 100, imatge: 'assets/insignies/Ins_B3_P4.jpg', descripcio: 'Investigació local i síntesi de continguts.' },

    // Bloc 4: Tasques de Presentacions Digitals a Aules
    { id: 'B4_P1', nom: 'Presentació Meravelles', categoria: 'ACTIVITAT', punts: 100, imatge: 'assets/insignies/Ins_B4_PresentacionsDigitals.jpg', descripcio: 'Disseny responsable i exposició de les meravelles del món.' },
    { id: 'B4_P2', nom: 'Presentació Pròpia', categoria: 'ACTIVITAT', punts: 300, imatge: 'assets/insignies/Ins_B4_PresentacionsDigitals.jpg', descripcio: 'Creació de presentació i exposició de tema lliure propi.' },

    // Bloc 5: Tasques de Pensament Computacional i Programació a Aules
    { id: 'B5', nom: 'Code.org', categoria: 'ACTIVITAT', punts: 300, imatge: 'assets/insignies/Ins_B5A_Programacio.jpg', descripcio: 'Resolució dels reptes de pensament computacional a Code.org.' },
    { id: 'B5_P1', nom: 'Code.org', categoria: 'ACTIVITAT', punts: 300, imatge: 'assets/insignies/Ins_B5A_Programacio.jpg', descripcio: 'Resolució dels reptes de pensament computacional a Code.org.' },

    // Insígnies de Superació de Blocs (OK = Verd, PRO = Daurat)
    { id: 'B1_OK', nom: 'Bloc 1 Superat', categoria: 'SUPERAT', punts: 0, imatge: 'assets/insignies/Ins_B1A_IdentitatDigital.jpg', descripcio: 'Identitat Digital completada amb èxit.' },
    { id: 'B1_PRO', nom: 'Bloc 1 PRO (Excel·lència)', categoria: 'PRO', punts: 0, imatge: 'assets/insignies/Ins_B1B_IdentitatDigitalPRO.jpg', descripcio: 'Nota excel·lent (>= 9) al Bloc 1.' },
    { id: 'B2_OK', nom: 'Bloc 2 Superat', categoria: 'SUPERAT', punts: 0, imatge: 'assets/insignies/Ins_B2A_DispositiusDigitals.jpg', descripcio: 'Dispositius Digitals completat amb èxit.' },
    { id: 'B2_PRO', nom: 'Bloc 2 PRO (Excel·lència)', categoria: 'PRO', punts: 0, imatge: 'assets/insignies/Ins_B2B_DispositiusDigitalsPRO.jpg', descripcio: 'Nota excel·lent (>= 9) al Bloc 2.' },
    { id: 'B3_OK', nom: 'Bloc 3 Superat', categoria: 'SUPERAT', punts: 0, imatge: 'assets/insignies/Ins_B3A_BuscadorsWeb.jpg', descripcio: 'Buscadors Web completat amb èxit.' },
    { id: 'B3_PRO', nom: 'Bloc 3 PRO (Excel·lència)', categoria: 'PRO', punts: 0, imatge: 'assets/insignies/Ins_B3B_BuscadorsWebPRO.jpg', descripcio: 'Nota excel·lent (>= 9) al Bloc 3.' },
    { id: 'B4_OK', nom: 'Bloc 4 Superat', categoria: 'SUPERAT', punts: 0, imatge: 'assets/insignies/Ins_B4_PresentacionsDigitals.jpg', descripcio: 'Presentacions Digitals completat amb èxit.' },
    { id: 'B4_PRO', nom: 'Bloc 4 PRO (Excel·lència)', categoria: 'PRO', punts: 0, imatge: 'assets/insignies/Ins_B4B_PresentacionsDigitalsPRO.jpg', descripcio: 'Nota excel·lent (>= 9) al Bloc 4.' },
    { id: 'B5_OK', nom: 'Bloc 5 Superat', categoria: 'SUPERAT', punts: 0, imatge: 'assets/insignies/Ins_B5A_Programacio.jpg', descripcio: 'Programació completada amb èxit.' },
    { id: 'B5_PRO', nom: 'Bloc 5 PRO (Excel·lència)', categoria: 'PRO', punts: 0, imatge: 'assets/insignies/Ins_B5B_ProgramacioPRO.jpg', descripcio: 'Nota excel·lent (>= 9) al Bloc 5.' },

    // Especials
    { id: 'ESP_01', nom: 'Benvingut', categoria: 'ESPECIAL', punts: 0, imatge: 'assets/insignies/Ins_Esp_01_Benvingut.jpg', descripcio: 'Primera presa de contacte amb el curs.' },
    { id: 'ESP_02', nom: 'Mentor Digital', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_02_MentorDigital.jpg', descripcio: 'Ajuda desinteressada a un company a l\'aula.' },
    { id: 'ESP_03', nom: 'Velocista Digital', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_03_VelocistaDigital.jpg', descripcio: 'Ràpida resolució amb qualitat.' },
    { id: 'ESP_04', nom: 'Explorador de Recursos', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_04_ExploradorRecursos.jpg', descripcio: 'Aprofitament de materials complementaris.' },
    { id: 'ESP_05', nom: 'Debugger', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_05_Debugger.jpg', descripcio: 'Localització i correcció d\'errors a l\'ordinador.' },
    { id: 'ESP_06', nom: 'Guardonat en Equip', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_06_GuardonatEquip.jpg', descripcio: 'Treball cooperatiu exemplar.' },
    { id: 'ESP_07', nom: 'Superador', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_07_Superador.jpg', descripcio: 'Constància davant una tasca complexa.' },
    { id: 'ESP_08', nom: 'Visitant TIC', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_08_VisitantTIC.jpg', descripcio: 'Participació activa a les sessions pràctiques.' },
    { id: 'ESP_09', nom: 'Scratcher', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_09_Scratcher.jpg', descripcio: 'Bona lògica en blocs de programació.' },
    { id: 'ESP_10', nom: 'Investigador Expert', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_10_InvestigadorExpert.jpg', descripcio: 'Comprovació rigorosa de la veracitat a internet.' },
    { id: 'ESP_11', nom: 'Presentador', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_11_Presentador.jpg', descripcio: 'Bona exposició oral del projecte.' },
    { id: 'ESP_12', nom: 'Busca-Paraules', categoria: 'ESPECIAL', punts: 50, imatge: 'assets/insignies/Ins_Esp_12_BuscaParaules.png', descripcio: 'Habilitat amb paraules clau i operadors booleans.' },

    // Kahoots (Podi)
    { id: 'ESP_13', nom: 'Guanyador Kahoot (1r)', categoria: 'KAHOOT_1', punts: 100, imatge: 'assets/insignies/ins_kahoot_1.jpg', descripcio: 'Primer lloc al repàs competitiu de Kahoot.' },
    { id: 'ESP_14', nom: 'Segon al Kahoot (2n)', categoria: 'KAHOOT_2', punts: 50, imatge: 'assets/insignies/ins_kahoot_2.jpg', descripcio: 'Segon lloc al repàs competitiu de Kahoot.' },
    { id: 'ESP_15', nom: 'Tercer al Kahoot (3r)', categoria: 'KAHOOT_3', punts: 25, imatge: 'assets/insignies/ins_kahoot_3.jpg', descripcio: 'Tercer lloc al repàs competitiu de Kahoot.' },

    // Penalitzacions / Atenció
    { id: 'EN_01', nom: 'Absent', categoria: 'PENALITZACIO', punts: -50, imatge: 'assets/insignies/Ins_Neg_05_Absent.jpg', descripcio: 'Falta injustificada o no aprofitament de la sessió.' },
    { id: 'EN_02', nom: 'El Pessat', categoria: 'PENALITZACIO', punts: -50, imatge: 'assets/insignies/Ins_Neg_02_ElPessatl.jpg', descripcio: 'Distracció reiterada als companys de classe.' },
    { id: 'EN_03', nom: 'El Troll', categoria: 'PENALITZACIO', punts: -100, imatge: 'assets/insignies/Ins_Neg_01_ElTroll.jpg', descripcio: 'Conducta inadequada o comentaris nocius a la xarxa.' },
    { id: 'EN_04', nom: 'Escapista', categoria: 'PENALITZACIO', punts: -50, imatge: 'assets/insignies/Ins_Neg_04_Escapista.jpg', descripcio: 'Obertura de jocs o continguts fora de la tasca encomanada.' },
    { id: 'EN_05', nom: 'Mòbilmaníac', categoria: 'PENALITZACIO', punts: -50, imatge: 'assets/insignies/Ins_Neg_03_Mòbilmaníac.jpg', descripcio: 'Ús indegut del dispositiu mòbil a l\'aula.' }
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
    return INSIGNIES.find(b => b.id === id) || null;
}

