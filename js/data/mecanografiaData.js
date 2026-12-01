// Curs progressiu de mecanografia estil AgileFingers per a 1r d'ESO (25 lliçons en 5 blocs de 5)
// Total pressupost XP del Gimnàs: Blocs 1-3 (15x15 = 225 XP) + Bloc 4 (5x25 = 125 XP) + Bloc 5 (5x30 = 150 XP) = 500 XP exactes
export const MECANOGRAFIA_BLOCS = [
    { id: 1, nom: 'Bloc 1: Fila Guia', rang: [1, 5], color: 'amber', icona: '🖐️' },
    { id: 2, nom: 'Bloc 2: Fila Superior', rang: [6, 10], color: 'cyan', icona: '⬆️' },
    { id: 3, nom: 'Bloc 3: Fila Inferior', rang: [11, 15], color: 'emerald', icona: '⬇️' },
    { id: 4, nom: 'Bloc 4: Domini Tècnic', rang: [16, 20], color: 'purple', icona: '⚡' },
    { id: 5, nom: 'Bloc 5: Textos Reals', rang: [21, 25], color: 'rose', icona: '🏆' }
];

export const MECANOGRAFIA_LESSONS = [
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
