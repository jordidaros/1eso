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
                id: 'B1_R1',
                titol: 'Empremta Digital i Privadesa',
                descripcio: 'Comprendre què deixem a internet quan naveguem i com protegir les nostres dades personals.',
                punts: 100,
                tipus: 'concepte_i_test',
                teoria: {
                    resum: 'Tot el que fem a internet (cerques, likes, fotos que pugem, comentaris) deixa un rastre conegut com a EMPREMTA DIGITAL. Esta empremta és pràcticament permanent i pot influir en la nostra reputació futura.',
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
                            { text: 'Configurar el teu perfil en mode PRIVAT perquè només amics reals puguen veure el que publiques.', correcta: true, explicacio: 'Molt bé! Mantindre el perfil privat et dóna control sobre la teua intimitat.' }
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
                            detall: 'Revisa tot el document: utilitza sempre la mateixa font (ex: Arial o Calibri, tamany 11 o 12) i el mateix interlineat. Si has buscat informació a la xarxa, elimina enllaços blaus, subratllats, fons grisos estranys i referències numèriques com "[2]".',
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
                            titol: 'Guardar i Lliurar a Aules',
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
        subtitol: 'Cerca avançada, fonts fiables, guardar informació i investigació',
        icon: '🔍',
        color: 'from-emerald-600 to-teal-700',
        reptes: [
            {
                id: 'B3_P1',
                numero: 1,
                titol: 'Pràctica 1: Com Buscar',
                descripcio: 'Buscadors avançats, filtres i operadors de cerca per a trobar informació precisa.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    tipus: [
                        { nom: '1. Cerca en pàgina coneguda', desc: 'Ctrl + F per trobar ràpidament una dada dins d\'un lloc web.' },
                        { nom: '2. Buscadors especialitzats', desc: 'Buscadors temàtics (PubMed, Google Acadèmic).' },
                        { nom: '3. Operadors de cerca', desc: 'Cometes "frase exacta", filetype:pdf, site:domini.' }
                    ]
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Quin operador s\'utilitza per a buscar un tipus concret de fitxer (com un PDF)?',
                        opcions: [
                            { text: 'filetype:pdf', correcta: true, explicacio: 'Molt bé! filetype: filtra pel format desitjat.' },
                            { text: 'cerca:pdf', correcta: false },
                            { text: 'download:pdf', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B3_P2',
                numero: 2,
                titol: 'Pràctica 2: Disney',
                descripcio: 'Cerca guiada de fonts d\'informació i contrast de dades a Internet.',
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
                descripcio: 'Verificació històrica, cerca avançada i fiabilitat de les dades digitals.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    resum: 'Aprendre a utilitzar dates, arxius digitals i cercadors per a investigar esdeveniments històrics.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Com pots buscar informació sobre un fet històric acotant els resultats a un any concret?',
                        opcions: [
                            { text: 'Afegint l\'any i cometes per a la frase exacta, com "1945".', correcta: true, explicacio: 'Molt bé! Les cometes asseguren que el motor cerque exactament eixa data.' },
                            { text: 'Escriure només paraules soltes.', correcta: false }
                        ]
                    }
                ]
            },
            {
                id: 'B3_P4',
                numero: 4,
                titol: 'Pràctica 4: Coneix La Vall',
                descripcio: 'Recerca local, extracció de dades fiables i síntesi de continguts de la Vall d\'Uixó.',
                punts: 25,
                aulesPunts: 100,
                puntsTotals: 125,
                teoria: {
                    resum: 'Aplicar totes les tècniques de cerca aprenent sobre el patrimoni i la història de la Vall d\'Uixó.'
                },
                activitats: [
                    {
                        tipus: 'quiz',
                        pregunta: 'Si cerquem informació oficial sobre la Vall d\'Uixó, quina font és la més recomanada?',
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
