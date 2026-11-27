// Lliçons progressives de mecanografia per a l'alumnat de 1r d'ESO
// Seqüència pedagògica: Tecles base -> Ampliació per files -> Paraules -> Accents/Símbols/Nombres -> Textos llargs
export const MECANOGRAFIA_LESSONS = [
    {
        id: 'mec-1',
        titol: 'Nivell 1: Fila Guia - Primeres Lletres (F, J, D, K)',
        descripcio: 'Col·loca els dits a la fila guia: Índex esquerre a la F (té un relleu), índex dret a la J (té un relleu). Cors a la D i a la K.',
        ditsGuia: 'f j d k',
        textos: [
            'ff jj dd kk fj dk jf kd',
            'fjdk dkfj fff jjj ddd kkk',
            'fk dj kf jd fjdk kdjf'
        ],
        puntsPerSuperacio: 40
    },
    {
        id: 'mec-2',
        titol: 'Nivell 2: Fila Guia - Ampliació (A, S, L, Ñ)',
        descripcio: 'Afegim els dits anulars (S, L) i els dits menuts (A, Ñ). Polsa sempre la barra d\'espai amb el polze.',
        ditsGuia: 'a s l ñ',
        textos: [
            'aa ss ll ññ as lñ sa ñl',
            'asdf jklñ asdf jklñ',
            'fa da sa la fada sala falda',
            'la fada de la sala fa la falda'
        ],
        puntsPerSuperacio: 50
    },
    {
        id: 'mec-3',
        titol: 'Nivell 3: Fila Guia - Centre (G, H)',
        descripcio: 'Els dits índexs s\'estiren cap al centre per a polsar G i H, i tornen de seguida a la seua posició base F i J.',
        ditsGuia: 'g h (amb els índexs)',
        textos: [
            'fg hj gh hg fg hj gh',
            'gas gas sall fall faig fada',
            'la salsa del fada ha fallat',
            'agafa la faldeta a la sala dalt'
        ],
        puntsPerSuperacio: 50
    },
    {
        id: 'mec-4',
        titol: 'Nivell 4: Fila Superior - Primeres Lletres (E, I, R, U)',
        descripcio: 'Els dits pugen des de la fila guia per a polsar E, I, R, U i tornen ràpidament a descansar a la fila guia.',
        ditsGuia: 'e i r u',
        textos: [
            'ded kik frf juj de ki fr ju',
            'riu era rei fer ser sur dur',
            'el rei te un riu de seda freda',
            'la fada feia un regal al rei'
        ],
        puntsPerSuperacio: 60
    },
    {
        id: 'mec-5',
        titol: 'Nivell 5: Fila Superior - Completa (Q, W, T, Y, O, P)',
        descripcio: 'Completant tota la fila superior amb el moviment àgil dels menuts (Q, P) i la resta de dits.',
        ditsGuia: 'q w t y o p',
        textos: [
            'qwer tyui op po iu yt rewq',
            'pot trot que qui per perque pol',
            'el gat petit puja al teulat que regalima',
            'tot el poble porta pa que crema a la taula'
        ],
        puntsPerSuperacio: 60
    },
    {
        id: 'mec-6',
        titol: 'Nivell 6: Fila Inferior - Primeres Lletres (C, V, B, N, M)',
        descripcio: 'Els dits baixen cap a la fila inferior: polsa C, V, B amb la mà esquerra i N, M amb la mà dreta.',
        ditsGuia: 'c v b n m',
        textos: [
            'cvb bvc nmn mnb cv bn vm',
            'vi van boca mar ma mare bon',
            'el ninot menja pa amb vi i ametles',
            'bona nit a tots des de la vora del mar'
        ],
        puntsPerSuperacio: 70
    },
    {
        id: 'mec-7',
        titol: 'Nivell 7: Fila Inferior - Completa (Z, X, C, V, B, N, M)',
        descripcio: 'Fila inferior completa, usant els dits menuts per a la Z i els anulars per a la X.',
        ditsGuia: 'z x c v b n m',
        textos: [
            'za xs cd vf bg nh mj k, l.',
            'zona zero taxa examen xemeneia canvi',
            'el cavall corre per la zona del bosc mixt',
            'va fer un examen de dibuix amb el pinzell blau'
        ],
        puntsPerSuperacio: 70
    },
    {
        id: 'mec-8',
        titol: 'Nivell 8: Paraules per Files (Integració de Teclat)',
        descripcio: 'Formem paraules reals combinant les tres files bàsiques sense majúscules ni símbols rars.',
        ditsGuia: 'Totes les lletres bàsiques',
        textos: [
            'fada gas riu terra casa tren bosc verd',
            'el meu germa vol viatjar en un tren rapid',
            'la barca blanca sura sobre les ones blaves del mar',
            'cada mati fem esport al gran parc verd del poble'
        ],
        puntsPerSuperacio: 80
    },
    {
        id: 'mec-9',
        titol: 'Nivell 9: Majúscules i Tecla Shift (Majús)',
        descripcio: 'Polsa la tecla Shift (Majús) amb la mà contrària a la lletra que vols escriure en majúscula.',
        ditsGuia: '⇧ Shift + Lletra',
        textos: [
            'Asdf Jklñ Roma Paris Londres Valencia Castello',
            'Joan i Maria viatgen a La Vall d Uixo',
            'El Nil i la Paula van visitar el riu Segura',
            'IES Benigaslo es un institut ple d energia positiva'
        ],
        puntsPerSuperacio: 80
    },
    {
        id: 'mec-10',
        titol: 'Nivell 10: Accents i Caràcters Valencians (À, È, É, Í, Ò, Ó, Ú, Ç, ·)',
        descripcio: 'Aprén a polsar la tecla de l\'accent abans de la vocal, la ce trencada i el punt volat (ela geminada).',
        ditsGuia: 'ç à è é í ò ó ú ·',
        textos: [
            'façana plaça lliçó cançó força braç traç',
            'instal·lació col·lecció pel·lícula il·lusió til·la',
            'demà cafè cantó camió país químic ciència memòria',
            'la lliçó de ciències parla de la col·lecció de fòssils a la plaça'
        ],
        puntsPerSuperacio: 90
    },
    {
        id: 'mec-11',
        titol: 'Nivell 11: Signes de Puntuació i Símbols (., : ; - ? ! " \')',
        descripcio: 'La bona puntuació és imprescindible per a comunicar-se clarament. Practica comes, punts i signes.',
        ditsGuia: '. , : ; - ? ! " \'',
        textos: [
            'hola, que tal? molt be! i tu?',
            'punt i seguit. punt i a part; dos punts: cometes "aixi"',
            'atencio: quin dia es hui? hui es dilluns!',
            'recorda sempre: "la practica fa el mestre", com deia la mestra.'
        ],
        puntsPerSuperacio: 90
    },
    {
        id: 'mec-12',
        titol: 'Nivell 12: Fila Numèrica (1 2 3 4 5 6 7 8 9 0)',
        descripcio: 'Domina els números de la fila superior sense mirar el teclat.',
        ditsGuia: '1 2 3 4 5 6 7 8 9 0',
        textos: [
            '1 2 3 4 5 6 7 8 9 0 10 20 30 100',
            '12 de maig de 2026 a les 09:30 hores',
            'l ordinador te 16 gb de ram i 512 gb de disc ssd',
            'el grup de 1r d eso te 25 alumnes i 10 ordinadors portatils'
        ],
        puntsPerSuperacio: 100
    },
    {
        id: 'mec-13',
        titol: 'Nivell 13: Vocabulari Informàtic i Maquinari (Bloc 2)',
        descripcio: 'Practica escrivint amb soltesa els conceptes claus de Dispositius Digitals que estem estudiant a classe.',
        ditsGuia: 'Vocabulari de Maquinari',
        textos: [
            'ordinador microprocessador memòria placa base maquinari',
            'software perifèric entrada eixida emmagatzematge router',
            'connexió fibra òptica pantalles resolució pixels targeta',
            'el microprocessador i la memòria ram coordinen el funcionament de l equip'
        ],
        puntsPerSuperacio: 110
    },
    {
        id: 'mec-14',
        titol: 'Nivell 14: Ciberseguretat i Teclat Global',
        descripcio: 'Combinació de números, majúscules, minúscules, símbols i termes de xarxes.',
        ditsGuia: 'Ciberseguretat i Claus',
        textos: [
            'IP: 192.168.1.1 amb clau Wi-Fi segura!',
            'contrasenya robusta: P@ssw0rd_2026! es molt mes segura',
            'mai no reveles les teues dades personals en webs desconegudes',
            'una bona clau combina lletres majuscules minuscules numeros i simbols'
        ],
        puntsPerSuperacio: 120
    },
    {
        id: 'mec-15',
        titol: 'Nivell 15: Repte d\'Or - Text Continu (Mestre del Teclat)',
        descripcio: 'Demostra la teua màxima velocitat i concentració amb un paràgraf complet de ciutadania digital.',
        ditsGuia: 'Repte Final d\'Or',
        textos: [
            'La informàtica és la ciència que estudia el tractament automàtic de la informació mitjançant ordinadors. Saber escriure al teclat amb soltesa i agilitat ens permet expressar les nostres idees ràpidament i treballar millor en qualsevol projecte digital.',
            'Navegar per la xarxa ens obri un món immens d oportunitats per a aprendre, comunicar-nos i crear contingut de valor. Recorda protegir la teua identitat digital, respectar tothom en les teues relacions en línia i cuidar la teua salut postural davant de la pantalla. Felicitats per completar tot l entrenament de mecanografia!'
        ],
        puntsPerSuperacio: 150
    }
];
