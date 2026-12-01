// Dades i continguts didàctics per a Taller de Relacions Digitals Responsables (1r ESO)
// Basat directament en el currículum del DOGV i els materials de classe de l'IES Benigasló

export const BLOCS = [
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
