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
                descripcio: 'Recorregut ràpid en 7 estacions visuals per dominar la web: perfil, panell de progrés (oficials, opcionals i gimnàs), vitrina, rànquing, gimnàs, tenda i convivència.',
                punts: 25,
                tipus: 'tour_virtual',
                passosTour: [
                    {
                        pas: 1,
                        titolCurta: 'Barra i Perfil',
                        titol: 'La Barra Superior, Privadesa i el Teu Perfil',
                        icon: '👑',
                        color: 'from-blue-600 to-indigo-600',
                        resum: 'La barra superior sempre t\'acompanya per a moure\'t per tota la web en 1 clic.',
                        punts: [
                            { icon: '🧭', clau: 'Navegació directa', text: '⬅️ Arrere, Logotip ⚡ i els 5 apartats: Reptes, Gimnàs, Rànquing, Vitrina i Tenda.' },
                            { icon: '🛡️', clau: 'Privadesa protegida', text: 'Sempre apareix el teu Àlies i Grup (mai el teu nom real ni el NIA).' },
                            { icon: '👑', clau: 'Rang i Medalla', text: 'A la dreta veus les teues 🪙 CiberCoins, l\'Avatar, l\'Emblema de Nivell (N1–N12) i la ⭐ Destacada.' },
                            { icon: '🎭', clau: 'Menú del Perfil (▾)', text: 'Clica la píndola del perfil per veure el progrés d\'XP, canviar Avatar/VIP, activar o silenciar el so i eixir.' }
                        ]
                    },
                    {
                        pas: 2,
                        titolCurta: 'Tauler',
                        titol: 'El Tauler de Reptes, el Panell de Progrés i els 5 Blocs',
                        icon: '🚀',
                        color: 'from-indigo-600 to-purple-600',
                        resum: 'És la pantalla d\'inici («🗺️ Reptes» o logotip ⚡) per començar la faena de hui i veure el teu progrés.',
                        punts: [
                            { icon: '🚀', clau: 'Botó d\'Acció Ràpida', text: 'Polsa «Començar el Repte de hui» per entrar directe a la tasca de la sessió.' },
                            { icon: '📋', clau: '28 Tasques Oficials', text: '🟩 Verd (✓) superada • 🟥 Roig (✗) tasca passada no superada • 🟦 Blau pendent futura.' },
                            { icon: '⭐', clau: 'Opcionals i ⌨️ Gimnàs', text: 'Just davall tens les opcionals (verd ✓ si la fas o gris neutre sense creu si ha passat) i les 5 barres de progrés taronges del Gimnàs.' },
                            { icon: '📂', clau: '5 Blocs del Curs', text: 'Identitat, Dispositius, Buscadors, Presentacions i Programació (el Bloc Actiu destaca en color).' }
                        ]
                    },
                    {
                        pas: 3,
                        titolCurta: 'Vitrina',
                        titol: 'La Vitrina d\'Insígnies i la Medalla Destacada ⭐',
                        icon: '🏆',
                        color: 'from-amber-500 to-orange-600',
                        resum: 'El teu àlbum amb totes les medalles col·leccionables («🏅 Vitrina» o sobre el teu emblema).',
                        punts: [
                            { icon: '⭐', clau: 'Destacar medalla', text: 'Clica «⭐ Destacar» en qualsevol insígnia guanyada per lluir-la a la barra i al Rànquing.' },
                            { icon: '🥇', clau: 'Blocs PRO i Platí', text: 'Superar un bloc amb ≥ 9 dona 1 🪙; el 💎 Trofeu Platí (100% del curs) en dona 3 🪙.' },
                            { icon: '🔎', clau: 'Filtres ràpids', text: 'Filtra per Meues, Platí, Nivells, Blocs/PRO, Curriculars, Especials, Mecanografia i Kahoot.' }
                        ]
                    },
                    {
                        pas: 4,
                        titolCurta: 'Rànquing',
                        titol: 'El Rànquing de l\'Aula i els Filtres',
                        icon: '🥇',
                        color: 'from-emerald-500 to-teal-600',
                        resum: 'Consulta el podi d\'honor i la classificació d\'XP des de «🏆 Rànquing».',
                        punts: [
                            { icon: '🥇', clau: 'Podi Top 3', text: 'Mostra els 3 primers llocs amb àlies, rang N1–N12, insígnia destacada i Títol VIP.' },
                            { icon: '🔘', clau: '3 Filtres de vista', text: 'Alterna entre 🏫 La meua Classe (per defecte), 👥 El meu Grup i 🌍 Global 1r d\'ESO.' },
                            { icon: '⚡', clau: 'Pujada de nivell', text: 'Sumes XP amb reptes web, tasques d\'Aules, insígnies especials i lliçons del Gimnàs.' }
                        ]
                    },
                    {
                        pas: 5,
                        titolCurta: 'Gimnàs',
                        titol: 'El Gimnàs de Mecanografia ⌨️',
                        icon: '⌨️',
                        color: 'from-fuchsia-600 to-pink-600',
                        resum: 'Entrena l\'escriptura al tacte des de «⌨️ Gimnàs» i puja al rànquing de velocitat.',
                        punts: [
                            { icon: '⛔', clau: 'Norma d\'or', text: 'NOMÉS es pot usar quan ja has acabat i entregat totes les tasques del dia!' },
                            { icon: '🔓', clau: 'Obertura progressiva', text: 'El professorat va obrint els 5 blocs (de 5 en 5 lliçons) al llarg del curs des del panell docent.' },
                            { icon: '⌨️', clau: '25 Lliçons progressives', text: '3 fases per lliçó amb precisió mínima, ordre seqüencial i 🏆 Classificació pròpia.' },
                            { icon: '🏅', clau: '5 Insígnies + 🥇 1r de classe', text: 'Bronze (B1–3), Plata (B4), Mestre (+1 🪙) i als Blocs 4–5 (lliçons 16–25): Precisió Quirúrgica (0 errades, ≥25 PPM) i Dit de Llamp (≥40 PPM, ≥95%) amb +1 🪙 al 1r de classe!' }
                        ]
                    },
                    {
                        pas: 6,
                        titolCurta: 'Tenda',
                        titol: 'La Tenda de Recompenses i les CiberCoins 🪙',
                        icon: '🪙',
                        color: 'from-yellow-500 to-amber-600',
                        resum: 'Ja en marxa! Entra des de «🪙 Tenda» o clicant el teu comptador de monedes.',
                        punts: [
                            { icon: '⚖️', clau: 'Principi inviolable', text: 'Gastar CiberCoins MAI resta punts XP ni baixa de rang: van en un saldo paral·lel!' },
                            { icon: '🪙', clau: 'Com se\'n guanyen', text: 'Blocs PRO (≥ 9), 1r Kahoot, nivells N10–N12, 25 lliçons del Gimnàs, 1r de classe en Precisió/Dit de Llamp, especials i Platí.' },
                            { icon: '🛍️', clau: '19 Privilegis (1 a 5 🪙)', text: 'Triar lloc o parella, revisió prèvia, +1 punt en una pràctica, 15 min de joc lliure, Pack 6 Avatars, Títol VIP o insígnies!' },
                            { icon: '⚡', clau: 'Activació directa', text: 'En canviar un privilegi el professor rep l\'avís; els Avatars i Títol VIP s\'activen a l\'instant!' }
                        ]
                    },
                    {
                        pas: 7,
                        titolCurta: 'Convivència',
                        titol: 'Convivència Digital i Reglament d\'Aula 🛡️',
                        icon: '🛡️',
                        color: 'from-rose-600 to-red-700',
                        resum: 'Al peu de la Vitrina pots consultar sempre el Reglament i el teu expedient de conducta.',
                        punts: [
                            { icon: '🟡', clau: '4 Progressives (5 avisos)', text: 'El Pesat, Fora de Joc i Trencacables (-10 XP/avís); Mòbilmaníac (-20 XP/avís).' },
                            { icon: '🔒', clau: 'Bloqueig al 5/5', text: 'En arribar a 5 avisos reps la insígnia i queda bloquejada al Rànquing 14 dies.' },
                            { icon: '🔴', clau: '3 Directes (-50 XP)', text: 'Absent, Escapista i El Fotocòpia resten -50 XP i bloquegen la destacada 7 dies.' },
                            { icon: '⛔', clau: 'El Troll (falta greu)', text: 'Resta -100 XP directament i queda bloquejada al Rànquing TOT EL CURS.' }
                        ]
                    }
                ],
                quizTour: [
                    {
                        estacio: 1,
                        etiqueta: 'Estació 1 • Barra i Privadesa',
                        pregunta: 'Per què a la barra superior i al Rànquing apareix el teu Àlies i Grup en lloc del teu nom real i NIA?',
                        opcions: [
                            { text: 'Perquè la plataforma no sap el teu nom real.', correcta: false, explicacio: 'El professorat sí que t\'identifica al panell docent; l\'àlies és una capa de protecció pública.' },
                            { text: 'Per protegir la teua privadesa i identitat digital davant la resta de companys.', correcta: true, explicacio: 'Exacte! Així practiquem bones pràctiques de privadesa digital des del primer dia.' },
                            { text: 'Perquè només els alumnes de nivell 12 poden mostrar el nom real.', correcta: false, explicacio: 'Fals: la privadesa amb àlies aplica a tot l\'alumnat en tots els nivells.' }
                        ]
                    },
                    {
                        estacio: 1,
                        etiqueta: 'Estació 1 • Nivells i XP',
                        pregunta: 'Com es puja de nivell a la plataforma (des de N1 Apagat fins a N12 Llegenda Digital)?',
                        opcions: [
                            { text: 'Esperant que passe el temps sense fer res.', correcta: false, explicacio: 'Els punts es guanyen amb l\'esforç i les tasques de classe!' },
                            { text: 'Pagant diners reals o comprant monedes.', correcta: false, explicacio: 'Totalment fals: la plataforma és 100% educativa i gratuïta.' },
                            { text: 'Sumant punts XP amb reptes web, tasques d\'Aules, insígnies i lliçons del Gimnàs.', correcta: true, explicacio: 'Molt bé! Cada activitat superada suma XP que et fa pujar automàticament de nivell.' }
                        ]
                    },
                    {
                        estacio: 2,
                        etiqueta: 'Estació 2 • Acció Ràpida',
                        pregunta: 'Quan arribes a l\'aula d\'informàtica, quina és la forma més ràpida de començar la faena de hui?',
                        opcions: [
                            { text: 'Polsar el botó destacat d\'Acció Ràpida a la part superior del Tauler («Començar el Repte de hui»).', correcta: true, explicacio: 'Molt bé! Amb 1 sol clic entres directament al treball de la sessió.' },
                            { text: 'Obrir pestanyes de jocs i vídeos fins que t\'avise el professor.', correcta: false, explicacio: 'Recorda les normes de l\'aula: primer la faena de la sessió!' },
                            { text: 'Esperar que el professor vinga al teu ordinador a obrir-te la tasca.', correcta: false, explicacio: 'Pots ser autònom i entrar en 1 clic des del Tauler.' }
                        ]
                    },
                    {
                        estacio: 2,
                        etiqueta: 'Estació 2 • Panell de Progrés',
                        pregunta: 'Què indica cada color al Panell de Seguiment del Tauler (oficials, opcionals i gimnàs)?',
                        opcions: [
                            { text: 'Verd (✓) = superada, Roig (✗) = oficial passada no superada, Blau = pendent; i davall, gris neutre (sense creu) per a opcionals no fetes i taronja per al progrés del Gimnàs.', correcta: true, explicacio: 'Exacte! En un sol panell veus el teu progrés oficial, les opcionals i les 5 barres de progrés del Gimnàs.' },
                            { text: 'Tots els colors signifiquen el mateix, són només decoratius.', correcta: false, explicacio: 'No! Cada color indica en temps real si la tasca està superada, pendent, no entregada o en progrés.' },
                            { text: 'Roig significa excel·lent (10) i verd significa suspesa.', correcta: false, explicacio: 'Al contrari! Verd amb ✓ és superada i roig amb ✗ és no superada.' }
                        ]
                    },
                    {
                        estacio: 3,
                        etiqueta: 'Estació 3 • Vitrina',
                        pregunta: 'Com pots mostrar la teua insígnia favorita a tota la classe al Rànquing i a la barra superior?',
                        opcions: [
                            { text: 'Demanant-li-ho per escrit al director de l\'institut.', correcta: false, explicacio: 'No cal! Pots fer-ho tu mateix directament des de la Vitrina.' },
                            { text: 'No es pot fer, les insígnies són secretes i ningú les pot veure.', correcta: false, explicacio: 'Fals: la insígnia destacada és pública i visible per a tota la classe.' },
                            { text: 'Entrant a «🏅 Vitrina» i clicant el botó «⭐ Destacar» de qualsevol medalla aconseguida.', correcta: true, explicacio: 'Exacte! Pots canviar la teua medalla destacada quan vulgues (si no tens cap bloqueig de convivència).' }
                        ]
                    },
                    {
                        estacio: 3,
                        etiqueta: 'Estació 3 • Blocs PRO i Platí',
                        pregunta: 'Quina recompensa extra atorga superar un Bloc en nivell PRO (nota ≥ 9) o aconseguir el Trofeu Platí (100%)?',
                        opcions: [
                            { text: 'Et reinicien els punts XP a zero per a tornar a començar el curs.', correcta: false, explicacio: 'Mai! Els teus punts i medalles sempre es conserven.' },
                            { text: 'Monedes digitals CiberCoins (1 🪙 per cada Bloc PRO i 3 🪙 pel Trofeu Platí).', correcta: true, explicacio: 'Molt bé! L\'excel·lència als blocs i completar el 100% del curs premien amb CiberCoins per a la Tenda.' },
                            { text: 'No dona cap recompensa ni reconeixement especial.', correcta: false, explicacio: 'Fals: tant els Blocs PRO com el Trofeu Platí donen CiberCoins!' }
                        ]
                    },
                    {
                        estacio: 4,
                        etiqueta: 'Estació 4 • Rànquing',
                        pregunta: 'Quines vistes pots triar als filtres de «🏆 Rànquing» per consultar la classificació?',
                        opcions: [
                            { text: 'La meua Classe (per defecte), El meu Grup específic i la vista Global de 1r d\'ESO.', correcta: true, explicacio: 'Exacte! Pots comparar-te amb la teua classe, amb el teu grup o amb tot 1r d\'ESO.' },
                            { text: 'Només pots veure la teua pròpia fila, mai el podi dels companys.', correcta: false, explicacio: 'Fals: el Rànquing mostra el podi Top 3 i la taula completa amb àlies protegits.' },
                            { text: 'Només mostra el rànquing del professorat del centre.', correcta: false, explicacio: 'Fals: el Rànquing és exclusiu per a l\'alumnat de 1r d\'ESO.' }
                        ]
                    },
                    {
                        estacio: 4,
                        etiqueta: 'Estació 4 • Filtres de la Vitrina',
                        pregunta: 'Per a què serveixen els filtres superiors dins de la Vitrina d\'Insígnies?',
                        opcions: [
                            { text: 'Per esborrar les medalles que no t\'agraden.', correcta: false, explicacio: 'Les medalles no s\'esborren: els filtres només serveixen per trobar-les més ràpid.' },
                            { text: 'Per filtrar ràpidament per Meues, Trofeu Platí, Nivells, Blocs/PRO, Curriculars, Especials, Mecanografia o Kahoot.', correcta: true, explicacio: 'Molt bé! Així trobes en un segon qualsevol insígnia i veus què et falta per aconseguir.' },
                            { text: 'Per transferir els teus punts XP a un altre company.', correcta: false, explicacio: 'Els punts XP són personals i intransferibles.' }
                        ]
                    },
                    {
                        estacio: 5,
                        etiqueta: 'Estació 5 • Norma del Gimnàs',
                        pregunta: 'Quan està permés utilitzar el Gimnàs de Mecanografia a les classes?',
                        opcions: [
                            { text: 'En qualsevol moment, encara que no tingues el repte de classe entregat.', correcta: false, explicacio: 'No! La tasca del dia sempre és la prioritat absoluta.' },
                            { text: 'Està prohibit tot el curs per a tothom.', correcta: false, explicacio: 'Fals: quan el professor l\'òbriga, podràs practicar-hi en acabar la faena!' },
                            { text: 'Només quan el professor l\'ha obert i ja has acabat i entregat totes les tasques del dia.', correcta: true, explicacio: 'Molt bé! És la norma d\'or del Gimnàs: primer la faena del dia, després entrenament de teclat.' }
                        ]
                    },
                    {
                        estacio: 5,
                        etiqueta: 'Estació 5 • Funcionament del Gimnàs',
                        pregunta: 'Com funciona el Gimnàs de Mecanografia i les seues insígnies automàtiques?',
                        opcions: [
                            { text: '25 lliçons en 5 blocs de 5 (3 fases, precisió mínima), 5 insígnies automàtiques i +1 🪙 extra al 1r de classe en Precisió Quirúrgica o Dit de Llamp (Blocs 4–5).', correcta: true, explicacio: 'Exacte! Completar les 25 lliçons dona Mestre del Teclat (+1 🪙) i als Blocs 4–5 pots guanyar també Precisió Quirúrgica i Dit de Llamp (+1 🪙 al 1r de cada classe)!' },
                            { text: 'És un únic text sense precisió mínima, sense XP i sense insígnies.', correcta: false, explicacio: 'Fals: té 25 lliçons progressives, precisió mínima, XP i 5 insígnies automàtiques.' },
                            { text: 'Pots saltar directament a la lliçó 25 sense fer les anteriors.', correcta: false, explicacio: 'No! Les lliçons segueixen un ordre seqüencial per aprendre bé cada fila del teclat.' }
                        ]
                    },
                    {
                        estacio: 6,
                        etiqueta: 'Estació 6 • Tenda Operativa',
                        pregunta: 'Com entres a la Tenda de Recompenses i què passa quan bescanvies CiberCoins per un privilegi?',
                        opcions: [
                            { text: 'S\'ha de pagar amb diners reals en una botiga del carrer.', correcta: false, explicacio: 'Totalment fals: la plataforma és 100% gratuïta i usa només CiberCoins guanyades a classe.' },
                            { text: 'Des de «🪙 Tenda» o el comptador del perfil; el professor rep l\'avís al moment (i Avatars/Títol VIP s\'activen a l\'instant).', correcta: true, explicacio: 'Molt bé! La Tenda ja està operativa amb 19 privilegis d\'1 a 5 CiberCoins.' },
                            { text: 'La Tenda no existeix ni es pot obrir des de la web.', correcta: false, explicacio: 'Fals: ja està en marxa al menú superior!' }
                        ]
                    },
                    {
                        estacio: 6,
                        etiqueta: 'Estació 6 • Saldo Paral·lel',
                        pregunta: 'Què passa amb el teu Nivell/Rang i els teus punts XP quan gastes CiberCoins a la Tenda?',
                        opcions: [
                            { text: 'Tornes al Nivell 1 Apagat i perds totes les medalles.', correcta: false, explicacio: 'Totalment fals: les monedes no toquen mai el teu nivell d\'experiència.' },
                            { text: 'Cada CiberCoin gastada et resta 100 punts XP del Rànquing.', correcta: false, explicacio: 'Fals: els punts XP i les CiberCoins funcionen per separat.' },
                            { text: 'Mai resten punts XP ni baixes de rang: les CiberCoins van en un saldo paral·lel!', correcta: true, explicacio: 'Exacte! El teu rang (N1 a N12) i els teus punts XP són intocables.' }
                        ]
                    },
                    {
                        estacio: 7,
                        etiqueta: 'Estació 7 • Avisos Progressius',
                        pregunta: 'Què passa amb les insígnies d\'atenció progressives (El Pesat, Fora de Joc, Trencacables i Mòbilmaníac)?',
                        opcions: [
                            { text: 'Cada avís resta XP (-10 XP, o -20 XP amb el mòbil) i al 5/5 reps la insígnia i queda bloquejada al Rànquing 14 dies.', correcta: true, explicacio: 'Exacte! Per això convé cuidar el material, aprofitar el temps i respectar les normes d\'aula.' },
                            { text: 'Només són avisos de broma i no resten mai punts XP.', correcta: false, explicacio: 'Fals: cada avís descompta XP immediatament i acumula fins a 5/5.' },
                            { text: 'Amb un sol avís et tanquen el compte per a tot l\'any.', correcta: false, explicacio: 'No: són progressives de 5 avisos (1/5 a 5/5) per donar marge de millora.' }
                        ]
                    },
                    {
                        estacio: 7,
                        etiqueta: 'Estació 7 • Sancions Directes i El Troll',
                        pregunta: 'Quina diferència té la falta greu «El Troll» respecte a les altres insígnies directes (Absent, Escapista i El Fotocòpia)?',
                        opcions: [
                            { text: 'El Troll suma +100 XP de premi per fer riure la classe.', correcta: false, explicacio: 'En absolut! És la sanció més greu per conductes irrespectuoses o parts d\'ordre.' },
                            { text: 'El Troll resta -100 XP i bloqueja la destacada TOT EL CURS (les altres directes resten -50 XP i bloquegen 7 dies).', correcta: true, explicacio: 'Correcte! Respectar companys, professorat i fer treball propi garanteix un expedient impecable.' },
                            { text: 'Totes les insígnies d\'atenció només duren 1 hora i no resten XP.', correcta: false, explicacio: 'Fals: les directes resten -50 XP (7 dies) i El Troll resta -100 XP tot el curs.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A1',
                numero: 1,
                etiqueta: 'Activitat 1',
                titol: 'Mailer: Identitat Digital i Correu Oficial',
                descripcio: 'Descobrix què és la Identitat Digital de Conselleria, assegura la teua contrasenya i envia el teu primer correu amb imatge adjunta des d\'Outlook.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: La teua clau d\'accés a Conselleria',
                    instruccions: 'Abans d\'entrar al correu oficial, pensa per a què serveix el teu compte @alu.edu.gva.es:',
                    pregunta: 'Per a què serveix exactament la Identitat Digital (ID) que assigna la Conselleria d\'Educació a cada alumne?',
                    opcions: [
                        { text: 'Només per a rebre correus publicitaris i butlletins externs.', correcta: false, explicacio: 'No! És un compte educatiu oficial i segur que t\'acompanyarà tota l\'etapa escolar.' },
                        { text: 'És una identitat única que permet accedir a totes les aplicacions de Conselleria (Office 365, Aules, PortalEdu, LliureX, Wi-Fi...).', correcta: true, explicacio: 'Exacte! Amb un mateix compte (@alu.edu.gva.es) accedeixes a tot l\'ecosistema educatiu.' },
                        { text: 'Serveix exclusivament per a iniciar sessió en xarxes socials personals.', correcta: false, explicacio: 'Mai has d\'usar el correu educatiu oficial per a xarxes socials personals.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '🪪',
                    titol: 'Explicació Prèvia: La Identitat Digital (ID) i Outlook',
                    subtitol: 'Tot el que necessites saber abans d\'enviar el teu primer correu',
                    intro: 'La <strong>Identitat Digital (ID)</strong> és el conjunt de caràcters (<code>nomco1co2@alu.edu.gva.es</code>) que t\'identifica dins de l\'entorn en línia de la Conselleria d\'Educació durant tota la teua etapa educativa.',
                    targetes: [
                        {
                            icon: '🌐',
                            titol: 'On es veu i per a què serveix?',
                            punts: [
                                'Accés únic a <strong>Office 365</strong> (Outlook, Word, OneDrive), <strong>Aules</strong>, <strong>LliureX</strong>, <strong>PortalEdu</strong> i Wi-Fi.',
                                'Pots consultar la teua ID a través de <strong>Web Família</strong> o demanant-la al professorat (mòdul docent).'
                            ]
                        },
                        {
                            icon: '🔐',
                            titol: 'Canvi i Recuperació de Contrasenya',
                            punts: [
                                'Canvia la contrasenya inicial des de la pantalla d\'inici d\'Outlook.',
                                'Requisits obligatoris: <strong>mínim 8 caràcters</strong>, amb almenys <strong>1 número, 1 majúscula i 1 minúscula</strong>.',
                                'Si l\'oblides, la recuperes amb la <strong>data de naixement</strong> i la <strong>clau de recuperació</strong> (a Web Família).'
                            ]
                        },
                        {
                            icon: '📧',
                            titol: 'Accés al Correu (PC i Mòbil)',
                            punts: [
                                'Des d\'ordinador: entra a <strong>www.outlook.com</strong> amb <code>ID@alu.edu.gva.es</code>.',
                                'Des de mòbil: navegador, app oficial d\'<strong>Outlook</strong> o gestor de correu tipus <strong>Exchange</strong>.'
                            ]
                        }
                    ],
                    alerta: 'Important: guarda la teua contrasenya en un lloc segur (mai compartida ni enganxada a la pantalla) i tanca sessió en acabar la classe!'
                },
                guiaWord: {
                    icon: '📧',
                    titol: 'Guia Pràctica: Activitat 1 (Envia un correu amb imatge)',
                    subtitol: 'Seguix els passos al navegador i marca cada casella en completar-lo',
                    arxiu: '📧 Correu Outlook → Professor',
                    passos: [
                        {
                            num: 1,
                            titol: 'Accedir al teu correu d\'Outlook',
                            detall: 'Obri el navegador, entra a www.outlook.com i inicia sessió amb la teua Identitat Digital (@alu.edu.gva.es) i la teua contrasenya.',
                            enllac: { url: 'https://www.outlook.com', text: 'Obrir Outlook.com' },
                            casella: 'He entrat correctament al meu compte de correu d\'Outlook.'
                        },
                        {
                            num: 2,
                            titol: 'Revisar o canviar la contrasenya inicial',
                            detall: 'Si encara tens la contrasenya per defecte, canvia-la per una segura (mínim 8 caràcters, 1 majúscula, 1 minúscula i 1 número).',
                            casella: 'He comprovat que la meua contrasenya és segura i la recorde.'
                        },
                        {
                            num: 3,
                            titol: 'Buscar i guardar una imatge a Google',
                            detall: 'Busca a Google Imatges una foto que t\'agrade i siga apropiada per a classe. Fes clic dret → «Guarda la imatge com a...» a la carpeta Baixades.',
                            casella: 'He buscat i guardat a l\'ordinador una imatge que m\'agrada.'
                        },
                        {
                            num: 4,
                            titol: 'Redactar i enviar el correu al professor',
                            detall: 'A Outlook, polsa «Correu nou». Posa en «Per a»: j.darosvea@edu.gva.es (o l\'adreça que t\'indique el teu professor), escriu un assumpte clar (ex: Activitat 1 - El teu nom i grup), saluda breument, adjunta la imatge amb la icona del clip 📎 i polsa Envia.',
                            consell: 'Comprova a la carpeta «Elements enviats» que el correu ha eixit amb la imatge adjunta!',
                            casella: 'He enviat el correu amb assumpte clar i la imatge adjunta al professor.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. Requisits de Contrasenya Segura',
                        pregunta: 'Quina d\'estes contrasenyes compleix TOTS els requisits oficials de la Identitat Digital (mín. 8 caràcters, majúscula, minúscula i número)?',
                        opcions: [
                            { text: 'informatica', correcta: false, explicacio: 'Li falten majúscules i números, i és una paraula massa fàcil d\'endevinar.' },
                            { text: '12345678', correcta: false, explicacio: 'Només té números i és una de les claus més insegures del món.' },
                            { text: 'Beni2026a', correcta: true, explicacio: 'Correcte! Té 9 caràcters, combina majúscula (B), minúscules i números (2026).' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Recuperació de Contrasenya',
                        pregunta: 'Quines DOS dades necessites introduir a la pantalla d\'inici d\'Outlook si has oblidat la contrasenya de la teua ID Digital?',
                        opcions: [
                            { text: 'El teu color favorit i el nom de l\'institut.', correcta: false, explicacio: 'Incorrecte: el sistema de recuperació utilitza dades oficials verificades.' },
                            { text: 'La teua data de naixement i la clau de recuperació (disponible a Web Família).', correcta: true, explicacio: 'Molt bé! Amb la data de naixement i la clau de Web Família pots restablir-la de forma segura.' },
                            { text: 'El número de telèfon d\'un company de classe.', correcta: false, explicacio: 'Fals: la recuperació és sempre personal.' }
                        ]
                    },
                    {
                        tipus: 'emparellar',
                        titol: '3. Relaciona cada eina de la Conselleria amb la seua funció',
                        instruccions: 'Emparella cada element amb la seua utilitat real (1 sol intent per fila):',
                        parelles: [
                            { concepte: 'Outlook (@alu.edu.gva.es)', definicio: 'Consultar i enviar correus electrònics escolars oficials' },
                            { concepte: 'Web Família', definicio: 'Consultar la Identitat Digital i la clau de recuperació' },
                            { concepte: 'Tipus Exchange', definicio: 'Configuració per a afegir el correu educatiu al gestor del mòbil' },
                            { concepte: 'Office 365', definicio: 'Paquet en línia amb Word, OneDrive, PowerPoint i Teams' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A2',
                numero: 2,
                etiqueta: 'Activitat 2',
                titol: 'Auler: Accés a Aules i Primera Entrega',
                descripcio: 'Aprén a iniciar sessió a Aules, personalitza el fons de pantalla del teu ordinador i fes la teua primera entrega oficial d\'un fitxer.',
                punts: 0,
                aulesPunts: 50,
                puntsTotals: 50,
                explicacioPrevia: {
                    icon: '🏫',
                    titol: 'Explicació Prèvia: Com entrar i entregar tasques a Aules',
                    subtitol: 'Aules és la plataforma oficial on entregarem totes les pràctiques del curs',
                    targetes: [
                        {
                            icon: '🔑',
                            titol: 'Dades d\'Accés a Aules',
                            punts: [
                                'Adreça web: <strong>https://portal.edu.gva.es/aules/</strong> (tria «ESO»).',
                                '<strong>Usuari:</strong> el teu <strong>NIA</strong> (número d\'identificació de l\'alumne).',
                                '<strong>Contrasenya inicial:</strong> 3 primeres lletres del 1r cognom + data de naixement en format <code>ddmmaa</code> (ex: <code>dar301010</code>).'
                            ]
                        },
                        {
                            icon: '📤',
                            titol: '4 Passos per a Entregar una Tasca',
                            punts: [
                                '<strong>1.</strong> Entra al curs d\'Informàtica i clica sobre la tasca.',
                                '<strong>2.</strong> Polsa el botó blau <strong>«Afig la tramesa»</strong>.',
                                '<strong>3.</strong> Arrossega el fitxer dins el quadre de la fletxa blava (o polsa la icona d\'afegir fitxer).',
                                '<strong>4.</strong> Polsa sempre <strong>«Guarda els canvis»</strong> al final!'
                            ]
                        }
                    ],
                    alerta: 'Recorda: si tanques la pestanya sense polsar «Guarda els canvis», la tasca NO queda entregada!'
                },
                guiaWord: {
                    icon: '🖼️',
                    titol: 'Guia Pràctica: Activitat 2 (Fons de pantalla i Entrega a Aules)',
                    subtitol: 'Completa els passos al teu ordinador i marca cada casella en acabar',
                    arxiu: '🏫 Aules ESO → Activitat 2',
                    passos: [
                        {
                            num: 1,
                            titol: 'Accedir a Aules ESO',
                            detall: 'Entra al portal oficial d\'Aules, selecciona ESO i inicia sessió amb el teu NIA i la teua contrasenya.',
                            enllac: { url: 'https://portal.edu.gva.es/aules/', text: 'Obrir Portal Aules' },
                            casella: 'He iniciat sessió correctament a Aules i veig el curs d\'Informàtica.'
                        },
                        {
                            num: 2,
                            titol: 'Buscar i descarregar una imatge a Google',
                            detall: 'Busca a Google una imatge horitzontal de bona qualitat que t\'agrade per a l\'escriptori i guarda-la a l\'ordinador.',
                            casella: 'He descarregat una imatge nítida i apropiada per al fons de pantalla.'
                        },
                        {
                            num: 3,
                            titol: 'Posar la imatge com a fons de pantalla',
                            detall: 'Obri la carpeta on l\'has guardada, fes clic dret sobre la imatge i selecciona «Estableix com a fons de pantalla» (o des de Configuració de l\'escriptori).',
                            casella: 'He posat la imatge com a fons de pantalla del meu ordinador.'
                        },
                        {
                            num: 4,
                            titol: 'Entregar la imatge a la tasca d\'Aules',
                            detall: 'Torna a Aules, entra a l\'«Activitat 2: Penja una imatge en Aules», polsa «Afig la tramesa», arrossega la imatge al quadre i confirma amb «Guarda els canvis».',
                            casella: 'He pujat la imatge a l\'Activitat 2 d\'Aules i he polsat «Guarda els canvis».'
                        }
                    ]
                }
            },
            {
                id: 'B1_A3',
                numero: 3,
                etiqueta: 'Activitat 3',
                titol: 'Perfilat: Configuració del Perfil d\'Aules',
                descripcio: 'Actualitza el teu perfil d\'Aules amb la teua Identitat Digital, una imatge d\'usuari i una breu descripció personal.',
                punts: 0,
                aulesPunts: 50,
                puntsTotals: 50,
                explicacioPrevia: {
                    icon: '👤',
                    titol: 'Explicació Prèvia: Editar el Perfil i Confirmar el Correu a Aules',
                    subtitol: 'Configurar bé el perfil ajuda el professorat a reconéixer-te i rebre avisos',
                    targetes: [
                        {
                            icon: '⚙️',
                            titol: 'On s\'edita el perfil?',
                            punts: [
                                'Fes clic damunt del teu <strong>nom o avatar</strong> al cantó superior dret d\'Aules.',
                                'Al menú desplegable, polsa <strong>«Editar perfil»</strong>.'
                            ]
                        },
                        {
                            icon: '✉️',
                            titol: 'Canvi i Confirmació de Correu',
                            punts: [
                                'Comprova que a «Adreça electrònica» figura la teua ID Digital (<code>@alu.edu.gva.es</code>).',
                                'Si la canvies, Aules t\'enviarà un <strong>correu de confirmació</strong> a Outlook: has d\'obrir l\'enllaç que conté perquè el canvi siga efectiu!'
                            ]
                        },
                        {
                            icon: '🖼️',
                            titol: 'Imatge i Descripció',
                            punts: [
                                'A «Imatge de l\'usuari» pots arrossegar una foto o avatar per a identificar-te.',
                                'A «Descripció» escriu un breu text educat (aficions, interessos), sense posar dades privades (mai adreça ni telèfon).'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '⚙️',
                    titol: 'Guia Pràctica: Activitat 3 (Edita el teu perfil d\'Aules)',
                    subtitol: 'Fes els canvis al teu perfil d\'Aules i marca cada pas completat',
                    arxiu: '👤 Perfil d\'Aules',
                    passos: [
                        {
                            num: 1,
                            titol: 'Obrir l\'editor del teu perfil a Aules',
                            detall: 'Entra a Aules, fes clic sobre el teu nom a la part superior dreta i entra a «Editar perfil».',
                            enllac: { url: 'https://portal.edu.gva.es/aules/', text: 'Anar a Aules' },
                            casella: 'He obert la pantalla «Editar perfil» del meu compte d\'Aules.'
                        },
                        {
                            num: 2,
                            titol: 'Revisar l\'adreça electrònica',
                            detall: 'Comprova si la teua adreça ja és la teua Identitat Digital (@alu.edu.gva.es). Si apareix una altra antiga, canvia-la per la teua ID Digital.',
                            casella: 'He comprovat o actualitzat el meu correu a la meua Identitat Digital.'
                        },
                        {
                            num: 3,
                            titol: 'Afegir imatge de perfil i descripció',
                            detall: 'Arrossega una imatge apropiada al quadre «Imatge nova» i escriu una descripció curta i respectuosa sobre les teues aficions (sense dades personals sensibles).',
                            casella: 'He posat una imatge de perfil i una descripció adequada.'
                        },
                        {
                            num: 4,
                            titol: 'Guardar i confirmar el canvi de correu',
                            detall: 'Polsa el botó «Actualitza el perfil». Si has canviat el correu, entra al teu Outlook, busca el missatge d\'Aules i obri l\'enllaç de confirmació al navegador.',
                            casella: 'He polsat «Actualitza el perfil» (i he confirmat l\'enllaç a Outlook si he canviat el correu).'
                        }
                    ]
                }
            },
            {
                id: 'B1_A4',
                numero: 4,
                etiqueta: 'Activitat 4',
                titol: 'OneDriver: Organització de Carpetes al Núvol',
                descripcio: 'Descobrix OneDrive i crea una estructura ordenada de carpetes per al curs actual i totes les teues assignatures.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: Per què guardar al núvol?',
                    instruccions: 'Pensa què passa a l\'aula d\'informàtica on diversos grups usen els mateixos ordinadors cada dia:',
                    pregunta: 'Quin és el gran avantatge de guardar els teus treballs a OneDrive en lloc de deixar-los només a l\'Escriptori de l\'ordinador de classe?',
                    opcions: [
                        { text: 'Cap: els fitxers de l\'ordinador de classe no es perden ni s\'esborren mai.', correcta: false, explicacio: 'Error! Els ordinadors de l\'aula els usen molts alumnes i poden reiniciar-se o esborrar fitxers locals.' },
                        { text: 'Pots accedir-hi des de qualsevol ordinador (classe o casa) i no es perden encara que canvies de lloc o d\'equip.', correcta: true, explicacio: 'Exacte! OneDrive guarda els teus arxius al núvol vinculats al teu compte @alu.edu.gva.es.' },
                        { text: 'Només serveix per a guardar vídeos i música, no documents de classe.', correcta: false, explicacio: 'Fals: OneDrive permet crear i guardar documents Word, presentacions, imatges, PDFs i carpetes.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '☁️',
                    titol: 'Explicació Prèvia: Accés a OneDrive',
                    subtitol: 'El teu disc dur personal al núvol gratuït amb el compte de Conselleria',
                    targetes: [
                        {
                            icon: '🟦',
                            titol: '3 Maneres d\'Entrar a OneDrive',
                            punts: [
                                '<strong>Des del correu d\'Outlook:</strong> polsa els <strong>9 puntets</strong> del cantó superior esquerre i tria <strong>OneDrive</strong>.',
                                '<strong>Directament al navegador:</strong> entra a <strong>www.onedrive.com</strong>.',
                                '<strong>Des del mòbil o tauleta:</strong> instal·lant l\'app gratuïta de <strong>OneDrive</strong>.'
                            ]
                        },
                        {
                            icon: '🗂️',
                            titol: 'Com organitzar les carpetes',
                            punts: [
                                'Crea primer una carpeta principal per al <strong>curs actual</strong> (ex: <code>2026-2027</code>).',
                                'Dins d\'ixa carpeta, crea una subcarpeta per a <strong>cadascuna de les teues assignatures</strong> (Informàtica, Matemàtiques, Valencià, Anglés, etc.).'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '📁',
                    titol: 'Guia Pràctica: Activitat 4 (Carpetes de OneDrive)',
                    subtitol: 'Crea el teu arbre de carpetes i entrega la captura a Aules',
                    arxiu: '☁️ OneDrive → Captura a Aules',
                    passos: [
                        {
                            num: 1,
                            titol: 'Entrar al teu compte de OneDrive',
                            detall: 'Accedeix des dels 9 puntets d\'Outlook o directament des de www.onedrive.com amb el teu correu @alu.edu.gva.es.',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive.com' },
                            casella: 'He entrat al meu espai personal de OneDrive.'
                        },
                        {
                            num: 2,
                            titol: 'Crear la carpeta del curs actual',
                            detall: 'Polsa el botó «+ Nou» (o «+ Nuevo») → «Carpeta» i posa-li el nom del curs actual (ex: Curs 2026-2027).',
                            casella: 'He creat la carpeta principal del curs actual a OneDrive.'
                        },
                        {
                            num: 3,
                            titol: 'Crear una subcarpeta per cada assignatura',
                            detall: 'Entra dins de la carpeta del curs i crea una carpeta per a cadascuna de les assignatures que fas enguany (incloent «Informàtica»).',
                            casella: 'He creat dins la carpeta del curs totes les carpetes de les meues assignatures.'
                        },
                        {
                            num: 4,
                            titol: 'Fer una captura de pantalla i pujar-la a Aules',
                            detall: 'Fes una captura de pantalla on es vegen clarament totes les carpetes d\'assignatures creades i entrega-la a la tasca «Activitat 4» d\'Aules.',
                            consell: 'A Windows/LliureX pots usar l\'eina de retalls (o la tecla Impr Pant) per a guardar la captura com a imatge.',
                            casella: 'He fet la captura de pantalla amb totes les carpetes i l\'he pujada a Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'classificador',
                        titol: '1. Classificador: On convé guardar els treballs?',
                        instruccions: 'Classifica cada situació segons si és una Bona Pràctica al Núvol o una Mala Pràctica (1 sol intent per element):',
                        categories: ['Bona Pràctica', 'Mala Pràctica'],
                        elements: [
                            { nom: 'Organitzar els documents dins de OneDrive > Curs > Informàtica', categoria: 'Bona Pràctica' },
                            { nom: 'Deixar tots els treballs solts a l\'Escriptori de l\'aula sense còpia', categoria: 'Mala Pràctica' },
                            { nom: 'Posar noms clars com B1_A5_Horari.docx als arxius', categoria: 'Bona Pràctica' },
                            { nom: 'Anomenar tots els documents «Documento1», «Documento2»...', categoria: 'Mala Pràctica' },
                            { nom: 'Continuar a casa un treball començat a classe gràcies a OneDrive', categoria: 'Bona Pràctica' },
                            { nom: 'Deixar la sessió de OneDrive oberta en eixir de l\'aula', categoria: 'Mala Pràctica' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Accés ràpid des del correu',
                        pregunta: 'Si ja estàs dins del correu d\'Outlook al navegador, on has de polsar per passar directament a OneDrive?',
                        opcions: [
                            { text: 'Al botó d\'apagar l\'ordinador.', correcta: false, explicacio: 'No! Això tancaria l\'equip.' },
                            { text: 'Als 9 puntets del cantó superior esquerre (iniciador d\'aplicacions) i clicar OneDrive.', correcta: true, explicacio: 'Exacte! Des dels 9 puntets accedeixes en 1 clic a OneDrive, Word, PowerPoint i Teams.' },
                            { text: 'A la paperera de correus eliminats.', correcta: false, explicacio: 'Fals: la paperera només conté missatges esborrats.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A5',
                numero: 5,
                etiqueta: 'Activitat 5',
                titol: 'Horari Digital: El Meu Primer Word al Núvol',
                descripcio: 'Crea el teu horari escolar en un document de Word dins de OneDrive amb taules i colors distints per a cada assignatura.',
                punts: 0,
                aulesPunts: 50,
                puntsTotals: 50,
                explicacioPrevia: {
                    icon: '📅',
                    titol: 'Explicació Prèvia: Crear un Word a OneDrive i donar-li format',
                    subtitol: 'Primer contacte amb Microsoft Word en línia i les taules',
                    targetes: [
                        {
                            icon: '📝',
                            titol: 'Crear i anomenar el document',
                            punts: [
                                'Entra a la teua carpeta <strong>Informàtica</strong> de OneDrive.',
                                'Polsa <strong>«+ Nou» ➔ «Document de Word»</strong>.',
                                'Canvia immediatament el nom «Documento.docx» a la barra superior per un nom clar (ex: <code>B1_A5_Horari_ElTeuNom.docx</code>).'
                            ]
                        },
                        {
                            icon: '🎨',
                            titol: 'Taula i colors d\'assignatures',
                            punts: [
                                'Ves a la pestanya <strong>«Inserir» ➔ «Taula»</strong> i tria 6 columnes (Hores + Dilluns a Divendres) i les files de les teues sessions + pati.',
                                'Selecciona cada cel·la d\'una assignatura i aplica-li un <strong>color de sombreado / fons distint</strong> perquè es distingisquen d\'un cop d\'ull.'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '📅',
                    titol: 'Guia Pràctica: Activitat 5 (Horari Escolar en Word)',
                    subtitol: 'Elabora el teu horari a OneDrive, descarrega\'l i entrega\'l a Aules',
                    arxiu: '📄 B1_A5_Horari_Nom.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Crear el document de Word a la carpeta Informàtica',
                            detall: 'Entra a OneDrive → carpeta del curs → carpeta «Informàtica» i polsa «+ Nou» → «Document de Word».',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive' },
                            casella: 'He creat un document de Word nou dins la meua carpeta Informàtica.'
                        },
                        {
                            num: 2,
                            titol: 'Canviar el nom del document',
                            detall: 'Fes clic a la barra superior on posa «Documento» i reanomena\'l de forma clara (ex: B1_A5_Horari_MarcPerez).',
                            casella: 'He canviat el nom del document per un de clar i ordenat.'
                        },
                        {
                            num: 3,
                            titol: 'Inserir la taula i escriure el teu horari',
                            detall: 'Posa un títol centrat («HORARI DE 1r ESO - Grup X»), inserix una taula des de «Inserir → Taula» i ompli totes les hores, dies de la setmana, assignatures i pati.',
                            casella: 'He creat la taula completa amb totes les hores i assignatures del meu trimestre.'
                        },
                        {
                            num: 4,
                            titol: 'Aplicar colors distints a cada assignatura',
                            detall: 'Aplica un color de fons diferent a cada assignatura (mantén el mateix color quan una matèria es repetix diversos dies) i comprova que el text es llija bé.',
                            casella: 'He posat un color distint a cada assignatura i el disseny queda net i llegible.'
                        },
                        {
                            num: 5,
                            titol: 'Descarregar el Word i pujar-lo a Aules',
                            detall: 'Ves a «Arxiu → Crear una còpia → Descarregar una còpia» (format .docx) i entrega el fitxer a la tasca «Activitat 5» d\'Aules.',
                            casella: 'He descarregat el document .docx i l\'he entregat a Aules.'
                        }
                    ]
                }
            },
            {
                id: 'B1_A6',
                numero: 6,
                etiqueta: 'Activitat 6',
                titol: 'Connectat: Vincular Aules amb Microsoft 365',
                descripcio: 'Connecta el teu compte d\'Aules amb Office 365 i personalitza la portada afegint el bloc de Microsoft i el d\'Esdeveniments pròxims.',
                punts: 0,
                aulesPunts: 50,
                puntsTotals: 50,
                explicacioPrevia: {
                    icon: '🔌',
                    titol: 'Explicació Prèvia: Connectar Aules amb Microsoft',
                    subtitol: 'Tingues accés directe a Outlook, OneDrive, OneNote i Teams sense eixir d\'Aules',
                    targetes: [
                        {
                            icon: '🧩',
                            titol: 'Passos per a Afegir el Bloc Microsoft',
                            punts: [
                                '<strong>1.</strong> Entra a la pàgina inicial d\'Aules i polsa <strong>«Personalitza esta pàgina»</strong> (dalt a la dreta).',
                                '<strong>2.</strong> Busca l\'apartat <strong>«Afig un bloc»</strong> i tria <strong>«Microsoft»</strong>.',
                                '<strong>3.</strong> Seguix l\'assistent per vincular el teu compte <code>@alu.edu.gva.es</code>.'
                            ]
                        },
                        {
                            icon: '🗓️',
                            titol: 'Bloc d\'Esdeveniments Pròxims',
                            punts: [
                                'Afig també el bloc <strong>«Esdeveniments pròxims»</strong> a la portada.',
                                'T\'avisarà automàticament de les dates d\'entrega de tasques i exàmens de totes les matèries!'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '🔌',
                    titol: 'Guia Pràctica: Activitat 6 (Connecta Aules i Microsoft)',
                    subtitol: 'Configura els dos blocs a la portada d\'Aules i entrega la captura',
                    arxiu: '🏫 Portada Aules → Captura',
                    passos: [
                        {
                            num: 1,
                            titol: 'Activar «Personalitza esta pàgina» a Aules',
                            detall: 'Entra a la teua pàgina inicial (Tauler) d\'Aules i polsa el botó «Personalitza esta pàgina».',
                            enllac: { url: 'https://portal.edu.gva.es/aules/', text: 'Obrir Aules' },
                            casella: 'He activat el mode «Personalitza esta pàgina» a la portada d\'Aules.'
                        },
                        {
                            num: 2,
                            titol: 'Afegir el bloc «Microsoft» i vincular el compte',
                            detall: 'A l\'apartat «Afig un bloc», selecciona «Microsoft» i seguix les indicacions fins que aparega «actualment està connectat a Office 365» (amb accés a correu, OneNote, OneDrive i Teams).',
                            casella: 'He afegit el bloc Microsoft i he connectat el meu compte d\'Office 365.'
                        },
                        {
                            num: 3,
                            titol: 'Afegir el bloc «Esdeveniments pròxims»',
                            detall: 'Torna a «Afig un bloc» i afegeix també «Esdeveniments pròxims» per a veure sempre les pròximes dates d\'entrega.',
                            casella: 'He afegit el bloc «Esdeveniments pròxims» a la meua portada.'
                        },
                        {
                            num: 4,
                            titol: 'Capturar la pantalla i entregar a Aules',
                            detall: 'Polsa «Deixa de personalitzar esta pàgina», fes una captura de pantalla on es vegen clarament els dos blocs afegits i puja-la a l\'Activitat 6 d\'Aules.',
                            casella: 'He fet la captura on es veuen els dos blocs i l\'he entregada a Aules.'
                        }
                    ]
                }
            },
            {
                id: 'B1_A7',
                numero: 7,
                etiqueta: 'Activitat 7',
                titol: 'Avatar Creat: La Teua Identitat Personal a Internet',
                descripcio: 'Comprén què forma la nostra Identitat Personal a la xarxa (àlies, avatar, publicacions) i dissenya el teu propi avatar digital.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: Foto real o Avatar?',
                    instruccions: 'Quan participes en una web, joc o fòrum obert on hi ha persones que no coneixes en persona:',
                    pregunta: 'Per què és recomanable utilitzar un àlies i un avatar en lloc del teu nom complet i una foto real de la teua cara?',
                    opcions: [
                        { text: 'Perquè les fotos reals ocupen massa espai i no caben a Internet.', correcta: false, explicacio: 'No és una qüestió d\'espai, sinó de protecció de la teua privadesa.' },
                        { text: 'Per protegir la teua privadesa i evitar que desconeguts coneguen la teua identitat real o usen la teua imatge sense permís.', correcta: true, explicacio: 'Exacte! Un bon àlies i un avatar et representen amb estil sense exposar dades personals.' },
                        { text: 'Perquè està prohibit tindre càmera de fotos abans dels 18 anys.', correcta: false, explicacio: 'Fals: el motiu és cuidar la teua seguretat i la teua empremta digital.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '🎭',
                    titol: 'Explicació Prèvia: Identitat Personal a Internet',
                    subtitol: 'Tot allò que existix sobre nosaltres a la xarxa construeix qui som digitalment',
                    intro: 'La <strong>Identitat Personal a Internet</strong> és el conjunt de totes les informacions que hi ha sobre nosaltres a la xarxa: <em>el que publique + el que compartisc + el que existix sobre mi = La meua Identitat Digital</em>.',
                    targetes: [
                        {
                            icon: '🏷️',
                            titol: 'Àlies (Nickname)',
                            desc: 'És el nom que utilitzem a Internet. Pot ser el nom legal (en entorns formals/escolars) o un nom inventat (recomanat en jocs i xarxes obertes per a protegir-nos).'
                        },
                        {
                            icon: '🧑‍🚀',
                            titol: 'Avatar',
                            desc: 'És la imatge o personatge gràfic amb què ens identifiquem. Pot ser una foto real o una il·lustració personalitzada.'
                        },
                        {
                            icon: '💬',
                            titol: 'Altres Elements',
                            desc: 'Les nostres publicacions, servicis que usem, contactes, comentaris, valoracions, enllaços... i fins i tot les <strong>absències</strong> (allò que decidim no publicar).'
                        }
                    ]
                },
                guiaWord: {
                    icon: '🎨',
                    titol: 'Guia Pràctica: Activitat 7 (Crea el teu propi Avatar)',
                    subtitol: 'Dissenya un avatar que et represente i entrega\'l a Aules',
                    arxiu: '🖼️ Avatar personal (.png/.jpg)',
                    passos: [
                        {
                            num: 1,
                            titol: 'Obrir una web creadora d\'avatars',
                            detall: 'Accedeix a creartuavatar.com (o una altra eina gratuïta de creació d\'avatars que no demane registre amb dades personals).',
                            enllac: { url: 'https://www.creartuavatar.com/', text: 'Obrir CrearTuAvatar.com' },
                            casella: 'He obert l\'eina per crear el meu avatar digital.'
                        },
                        {
                            num: 2,
                            titol: 'Dissenyar el teu avatar personalitzat',
                            detall: 'Personalitza els trets (cabell, ulls, roba, fons, accessoris) fins que reflectisca el teu estil de forma respectuosa i original.',
                            casella: 'He dissenyat el meu propi avatar personalitzat.'
                        },
                        {
                            num: 3,
                            titol: 'Descarregar la imatge creada',
                            detall: 'Polsa el botó de descàrrega (format PNG o JPG) i guarda la imatge a la teua carpeta de Baixades o OneDrive.',
                            casella: 'He descarregat la imatge del meu avatar a l\'ordinador.'
                        },
                        {
                            num: 4,
                            titol: 'Penjar l\'avatar a Aules (i opcionalment al perfil)',
                            detall: 'Entrega la imatge a la tasca «Activitat 7» d\'Aules. Si vols, pots posar-te-la també com a nova imatge de perfil a Aules i/o Outlook!',
                            casella: 'He entregat el meu avatar a la tasca d\'Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. Fórmula de la Identitat Digital',
                        pregunta: 'De què depén la nostra Identitat Digital a Internet?',
                        opcions: [
                            { text: 'Només de la foto de perfil que triem el primer dia.', correcta: false, explicacio: 'És molt més àmplia que només la foto de perfil!' },
                            { text: 'Del que jo publique + el que jo compartisc + la informació que altres publiquen o existix sobre mi.', correcta: true, explicacio: 'Exacte! Fins i tot comentaris o fotos on ens etiqueten altres persones formen part de la nostra identitat digital.' },
                            { text: 'Només dels correus privats que no llig ningú.', correcta: false, explicacio: 'Fals: tot rastre públic o compartit hi suma.' }
                        ]
                    },
                    {
                        tipus: 'emparellar',
                        titol: '2. Elements de la Identitat Personal',
                        instruccions: 'Emparella cada concepte amb la seua definició exacta (1 sol intent per fila):',
                        parelles: [
                            { concepte: 'Àlies', definicio: 'Nom real o sobrenom inventat amb què ens presentem a la xarxa' },
                            { concepte: 'Avatar', definicio: 'Imatge o personatge gràfic que ens representa visualment' },
                            { concepte: 'Identitat Digital', definicio: 'Conjunt total de dades, fotos, comentaris i rastres sobre nosaltres a Internet' },
                            { concepte: 'Absències digitals', definicio: 'Allò que decidim no publicar per protegir la nostra privadesa' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A8',
                numero: 8,
                etiqueta: 'Activitat 8',
                titol: 'Investigador: Petjada Digital, Dret a l\'Oblit i Trolls',
                descripcio: 'Investiga què apareix a Google sobre tu i sobre una persona famosa, i aprén què són la petjada digital, el dret a l\'oblit i els trolls.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: Egosurfing a Google',
                    instruccions: 'Abans de fer l\'experiment de búsqueda a Google, pensa què podria aparéixer:',
                    pregunta: 'Si busques el teu nom i cognoms a Google, per què poden aparéixer resultats encara que tu mai hages creat una pàgina web?',
                    opcions: [
                        { text: 'És impossible: si no tens web pròpia, Google mai mostra res.', correcta: false, explicacio: 'Fals! Poden aparéixer llistes esportives, fotos d\'activitats, homònims (persones amb el mateix nom) o xarxes.' },
                        { text: 'Poden aparéixer notícies escolars, clubs esportius, mencions d\'altres persones o gent que es diu igual que tu.', correcta: true, explicacio: 'Molt bé! Revisar de tant en tant què apareix sobre nosaltres (egosurfing) ajuda a controlar la nostra identitat digital.' },
                        { text: 'Perquè Google s\'inventa notícies falses de cada estudiant.', correcta: false, explicacio: 'Google indexa pàgines reals existents a Internet.' }
                    ]
                },
                teoria: {
                    definicions: [
                        { terme: 'Petjada Digital', desc: 'Rastre permanent de dades que deixem cada vegada que naveguem, busquem, comentem, donem «m\'agrada» o pugem fotos a Internet.' },
                        { terme: 'Dret a l\'Oblit', desc: 'Dret reconegut per la llei europea (RGPD) a demanar als buscadors com Google que eliminen enllaços amb dades nostres obsoletes, falses o que ens perjudiquen.' },
                        { terme: 'Trolls a Internet', desc: 'Usuaris que publiquen missatges provocadors, ofensius o fora de tema amb l\'únic objectiu de molestar, generar baralles i cridar l\'atenció. Regla d\'or: no respondre\'ls mai!' }
                    ]
                },
                guiaWord: {
                    icon: '🔍',
                    titol: 'Guia Pràctica: Activitat 8 (Investigació en Word)',
                    subtitol: 'Crea el document a OneDrive, respon els 6 punts i puja\'l a Aules',
                    arxiu: '📄 B1_A8_Investigador_Nom.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Crear el document de Word a OneDrive',
                            detall: 'Entra a la carpeta «Informàtica» del teu OneDrive, crea un document nou de Word i canvia-li el nom (ex: B1_A8_Investigador_ElTeuNom.docx).',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive' },
                            casella: 'He creat i anomenat el document de Word a la carpeta Informàtica.'
                        },
                        {
                            num: 2,
                            titol: 'Buscar el teu nom i cognoms a Google (Captura 1)',
                            detall: 'Busca a Google el teu nom i cognoms entre cometes (ex: "Marc Pérez López"), fes una captura de pantalla dels resultats i apega-la al Word.',
                            casella: 'He buscat el meu nom a Google i he adjuntat la captura al document.'
                        },
                        {
                            num: 3,
                            titol: 'Buscar el nom d\'un famós a Google (Captura 2)',
                            detall: 'Fes la mateixa búsqueda amb el nom d\'una persona famosa (esportista, cantant, científic/a...) i adjunta la captura al document.',
                            casella: 'He buscat un personatge famós a Google i he adjuntat la captura.'
                        },
                        {
                            num: 4,
                            titol: 'Comparar el nombre de resultats',
                            detall: 'Respon a la pregunta 3 indicant aproximadament quants resultats ha trobat Google en el teu cas i quants en el del famós, explicant breument la diferència.',
                            consell: 'A Google, si no veus el comptador de resultats, clica el botó «Eines» (Herramientas) just davall de la barra de búsqueda.',
                            casella: 'He anotat i comparat el nombre de resultats trobats en cada cas.'
                        },
                        {
                            num: 5,
                            titol: 'Investigar i redactar els 3 conceptes clau',
                            detall: 'Busca per Internet i respon amb les teues pròpies paraules (sense copiar i apegar!) a les preguntes 4, 5 i 6: Què és la petjada digital? En què consistix el dret a l\'oblit? Què són els trolls a Internet?',
                            revelarConceptes: 'al_marcar',
                            casella: 'He buscat i redactat amb les meues paraules: petjada digital, dret a l\'oblit i trolls.'
                        },
                        {
                            num: 6,
                            titol: 'Guardar i entregar a Aules',
                            detall: 'Revisa l\'ortografia i la presentació del document, guarda\'l/descarrega\'l i puja\'l a la tasca «Activitat 8» d\'Aules.',
                            casella: 'He revisat, guardat i entregat el document a Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. El Dret a l\'Oblit',
                        pregunta: 'En què consistix exactament el «Dret a l\'Oblit» reconegut a la Unió Europea?',
                        opcions: [
                            { text: 'En el dret a oblidar-te de fer els deures d\'informàtica.', correcta: false, explicacio: 'Haha, no! És un dret legal real sobre protecció de dades.' },
                            { text: 'En el dret a sol·licitar que els buscadors (com Google) eliminen enllaços amb informació nostra obsoleta o perjudicial.', correcta: true, explicacio: 'Exacte! Protegix la reputació i la privadesa de les persones a Internet.' },
                            { text: 'En esborrar tot Internet a nivell mundial una vegada a l\'any.', correcta: false, explicacio: 'Fals: s\'aplica de forma individual a enllaços concrets que afecten una persona.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Com actuar davant d\'un Troll',
                        pregunta: 'Si en un fòrum o xarxa social un usuari desconegut t\'insulta només per provocar-te una discussió (un troll), quina és la millor reacció?',
                        opcions: [
                            { text: 'Insultar-lo més fort perquè veja que no tens por.', correcta: false, explicacio: 'Error! Això és exactament el que vol el troll («alimentar el troll») i et pot ficar en problemes.' },
                            { text: 'Donar-li el teu telèfon per arreglar-ho en persona.', correcta: false, explicacio: 'Molt perillós! Mai compartisques dades personals amb desconeguts.' },
                            { text: 'Ignorar-lo, no respondre-li, bloquejar-lo i reportar-lo a la plataforma (o avisar un adult).', correcta: true, explicacio: 'Excel·lent! «Don\'t feed the troll»: sense atenció, el troll perd tot el poder.' }
                        ]
                    },
                    {
                        tipus: 'emparellar',
                        titol: '3. Emparella cada concepte digital',
                        instruccions: 'Uneix cada terme amb la seua definició correcta (1 sol intent per fila):',
                        parelles: [
                            { concepte: 'Petjada Digital', definicio: 'Rastre permanent de dades, likes, búsquedes i fotos que deixem online' },
                            { concepte: 'Dret a l\'Oblit', definicio: 'Dret legal a demanar la retirada d\'enllaços personals obsolets als buscadors' },
                            { concepte: 'Troll', definicio: 'Usuari que busca provocar, molestar i generar conflicte deliberadament' },
                            { concepte: 'Egosurfing', definicio: 'Buscar el nostre propi nom a Google per revisar què ix sobre nosaltres' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A9',
                numero: 9,
                etiqueta: 'Activitat 9',
                titol: 'Cibersegur: El Cas de Virgínia i Riscos a la Xarxa',
                descripcio: 'Analitza la història del vídeo «Un vídeo muy especial» (Virgínia), identifica el ciberassetjament i avalua els riscos de publicar dades privades.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: Privadesa en situacions reals',
                    instruccions: 'Imagina que et marches de vacances amb la teua família una setmana fora del poble:',
                    pregunta: 'Quin risc té publicar en un perfil públic «Ens anem 10 dies a la platja, casa buida!»?',
                    opcions: [
                        { text: 'Cap risc, a la gent li agrada saber on estàs de vacances.', correcta: false, explicacio: 'Molt perillós! Qualsevol persona desconeguda pot llegir eixa informació.' },
                        { text: 'Estàs avisant a possibles lladres exactament quins dies no hi ha ningú a ta casa.', correcta: true, explicacio: 'Exacte! És un exemple clar de com una dada aparentment innocent pot posar en risc la seguretat física.' },
                        { text: 'Que el mòbil es quede sense bateria més ràpid.', correcta: false, explicacio: 'El problema real és la seguretat i la privadesa de la teua família.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '🛡️',
                    titol: 'Explicació Prèvia: El Vídeo de Virgínia i la Protecció a la Xarxa',
                    subtitol: 'Visualitzem «Un vídeo muy especial» (6:37) a classe o a Aules abans de contestar',
                    targetes: [
                        {
                            icon: '🎬',
                            titol: 'El cas de Virgínia',
                            desc: 'Al vídeo veurem una situació real on compartir informació o imatges privades pot escapar del nostre control en segons. Fixa\'t bé en què passa per a investigar després com s\'anomena este fenomen.'
                        },
                        {
                            icon: '🚨',
                            titol: 'Robatori d\'Identitat',
                            desc: 'Un dels ciberdelictes més freqüents. Si ens roben dades o comptes poden fer compres al nostre nom, accedir a xarxes socials o danyar la nostra reputació.'
                        },
                        {
                            icon: '🆘',
                            titol: 'Com actuar si hi ha un problema?',
                            desc: 'Mai et quedes callat/da ni cedisques a xantatges: <strong>guarda proves (captures)</strong>, bloqueja l\'agressor i <strong>parla immediatament amb els teus pares o professors</strong>.'
                        }
                    ]
                },
                teoria: {
                    definicions: [
                        { terme: 'Ciberassetjament (Ciberbullying)', desc: 'Assetjament, burla, humiliació o difusió de continguts per fer mal a una persona utilitzant Internet, mòbils o xarxes socials.' },
                        { terme: 'Sexting i Sextorsió', desc: 'Enviament de fotos o vídeos íntims a través del mòbil (sexting) que pot derivar en xantatge o difusió sense permís (sextorsió).' },
                        { terme: 'Grooming', desc: 'Engany d\'un adult que es fa passar per una altra persona a Internet per guanyar-se la confiança d\'un menor amb finalitats abusives.' }
                    ]
                },
                guiaWord: {
                    icon: '🛡️',
                    titol: 'Guia Pràctica: Activitat 9 (Anàlisi del Vídeo i Riscos)',
                    subtitol: 'Crea el document a OneDrive i contesta raonadament les 5 preguntes',
                    arxiu: '📄 B1_A9_Cibersegur_Nom.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Veure el vídeo «Un vídeo muy especial»',
                            detall: 'Visualitza amb molta atenció el vídeo de Virgínia projectat a classe o disponible dins del curs d\'Aules.',
                            casella: 'He vist completament el vídeo «Un vídeo muy especial» (història de Virgínia).'
                        },
                        {
                            num: 2,
                            titol: 'Crear el document de Word a OneDrive',
                            detall: 'Entra a OneDrive → carpeta «Informàtica», crea un document de Word nou i posa-li nom (ex: B1_A9_Cibersegur_ElTeuNom.docx).',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive' },
                            casella: 'He creat i anomenat el document de Word a OneDrive.'
                        },
                        {
                            num: 3,
                            titol: 'Contestar les preguntes de reflexió (1, 2 i 3)',
                            detall: 'Respon de manera desenvolupada (no amb un simple «sí/no»): 1) Quina és la teua opinió de la història? 2) Creus que podria passar-te a tu? 3) Què faries en cas que fores Virgínia?',
                            casella: 'He contestat de forma raonada les preguntes 1, 2 i 3 sobre el vídeo.'
                        },
                        {
                            num: 4,
                            titol: 'Identificar el terme del fenomen (Pregunta 4)',
                            detall: 'Investiga per Internet i indica quin terme definix exactament el que li passa a Virgínia, explicant amb les teues paraules en què consistix.',
                            revelarConceptes: 'al_marcar',
                            casella: 'He investigat, identificat i explicat el terme de la pregunta 4.'
                        },
                        {
                            num: 5,
                            titol: 'Analitzar els 5 riscos de dades personals (Pregunta 5)',
                            detall: 'Explica un per un els riscos concrets de publicar a la xarxa: (a) adreça postal, (b) dades bancàries, (c) contrasenyes, (d) dies en què no estaràs a casa, i (e) informació íntima sobre relacions.',
                            casella: 'He explicat els riscos dels 5 tipus de dades personals.'
                        },
                        {
                            num: 6,
                            titol: 'Guardar i entregar el document a Aules',
                            detall: 'Revisa que totes 5 preguntes estiguen clares i ben presentades, guarda el document i puja\'l a l\'Activitat 9 d\'Aules.',
                            casella: 'He revisat i entregat el document a la tasca d\'Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'classificador',
                        titol: '1. Semàfor de Privadesa: Segur vs Perillós compartir',
                        instruccions: 'Classifica cada informació segons si és segura de compartir públicament o perillosa (1 sol intent per element):',
                        categories: ['Segur compartir', 'Perillós compartir'],
                        elements: [
                            { nom: 'El teu videojoc o esport favorit', categoria: 'Segur compartir' },
                            { nom: 'L\'adreça del teu carrer i pis', categoria: 'Perillós compartir' },
                            { nom: 'Els dies exactes que la família estarà fora de casa', categoria: 'Perillós compartir' },
                            { nom: 'Un àlies inventat i un avatar dibuixat', categoria: 'Segur compartir' },
                            { nom: 'La contrasenya del teu correu o xarxa social', categoria: 'Perillós compartir' },
                            { nom: 'El número de targeta bancària dels pares', categoria: 'Perillós compartir' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Identificació de Ciberassetjament',
                        pregunta: 'Com s\'anomena l\'assetjament, burla o difusió de continguts per fer mal a una persona utilitzant Internet, mòbils o xarxes socials?',
                        opcions: [
                            { text: 'Ciberassetjament (o Ciberbullying).', correcta: true, explicacio: 'Exacte! A diferència de l\'assetjament tradicional, pot difondre\'s molt ràpid i les 24 hores del dia.' },
                            { text: 'Netiqueta digital.', correcta: false, explicacio: 'Al contrari! La Netiqueta són les normes de respecte i bona educació a la xarxa.' },
                            { text: 'Ofimàtica al núvol.', correcta: false, explicacio: 'No té res a veure: l\'ofimàtica són programes com Word o PowerPoint.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '3. Protocol d\'Actuació',
                        pregunta: 'Si sospites que algú està danyant la teua identitat digital o assetjant-te online, quin és el pas més important?',
                        opcions: [
                            { text: 'Amagar-ho i no dir res a ningú per vergonya.', correcta: false, explicacio: 'Mai! El silenci només beneficia qui assetja i empitjora el problema.' },
                            { text: 'Guardar proves, no respondre a provocacions i parlar immediatament amb els pares o el professorat.', correcta: true, explicacio: 'Molt bé! Demanar ajuda a adults de confiança permet tallar el problema de soca-rel.' },
                            { text: 'Enviar més fotos per intentar convéncer-lo que pare.', correcta: false, explicacio: 'Mai cedisques a un xantatge: sempre demanen més.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A10',
                numero: 10,
                etiqueta: 'Activitat 10',
                titol: 'Netiquetat: Normes de Netiqueta i Bona Identitat',
                descripcio: 'Aprén les normes de cortesia a Internet (Netiqueta) i les 6 regles d\'or per protegir la teua Identitat Digital.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: El llenguatge dels missatges',
                    instruccions: 'A Internet no ens veiem la cara ni sentim el to de veu, per això la forma d\'escriure importa molt:',
                    pregunta: 'Segons la Netiqueta, què s\'interpreta habitualment quan escrius un missatge SENCER EN MAJÚSCULES en un xat o correu?',
                    opcions: [
                        { text: 'Que estàs molt content i feliç.', correcta: false, explicacio: 'No! Les majúscules sostingudes no expressen alegria.' },
                        { text: 'Que estàs cridant o enfadat/da, i a més costa més de llegir.', correcta: true, explicacio: 'Exacte! En Netiqueta, ESCRIURE TOT EN MAJÚSCULES equival a cridar.' },
                        { text: 'Que el missatge és oficial i certificat per Google.', correcta: false, explicacio: 'Fals: només indica mal to o que t\'has deixat el Bloq Mayús activat.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '🤝',
                    titol: 'Explicació Prèvia: Bona Identitat Digital i Protecció',
                    subtitol: 'Les claus per a conviure amb respecte i seguretat a Internet',
                    targetes: [
                        {
                            icon: '🌟',
                            titol: 'Com tindre una bona Identitat Digital',
                            punts: [
                                '<strong>Perfils responsables:</strong> pensa bé què publiques i separa el perfil personal de l\'acadèmic.',
                                '<strong>Participació agradable (Netiqueta):</strong> sense paraules malsonants, amb empatia, sense fake news i demanant permís abans de pujar fotos d\'altres.',
                                '<strong>Revisa periòdicament</strong> què apareix sobre tu als buscadors i avisa si hi ha cap problema.'
                            ]
                        },
                        {
                            icon: '🔒',
                            titol: '6 Regles d\'Or per a Protegir-la',
                            punts: [
                                'Mai mostrar dades personals a la xarxa.',
                                'Evitar xarxes Wi-Fi públiques o desprotegides.',
                                'Usar pàgines segures (<strong>https://</strong> amb cadenat).',
                                'Contrasenyes segures i canviar-les periòdicament.',
                                'Actualitzar sempre el software (PC, mòbil, tauleta).',
                                'Configurar bé la seguretat i la privadesa.'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '🤝',
                    titol: 'Guia Pràctica: Activitat 10 (Explora Netiquetate.com)',
                    subtitol: 'Consulta el web oficial de Netiqueta, respon al Word i entrega a Aules',
                    arxiu: '📄 B1_A10_Netiqueta_Nom.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Accedir al web Netiquetate.com',
                            detall: 'Entra a https://www.netiquetate.com/ i llig amb atenció tots els passos i il·lustracions sobre la Netiqueta.',
                            enllac: { url: 'https://www.netiquetate.com/', text: 'Obrir Netiquetate.com' },
                            casella: 'He visitat i llegit els passos de la web netiquetate.com.'
                        },
                        {
                            num: 2,
                            titol: 'Crear el document de Word a OneDrive',
                            detall: 'Crea un document nou dins la carpeta «Informàtica» del teu OneDrive i posa-li nom (ex: B1_A10_Netiqueta_ElTeuNom.docx).',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive' },
                            casella: 'He creat i anomenat el document de Word a OneDrive.'
                        },
                        {
                            num: 3,
                            titol: 'Contestar les preguntes 1, 2 i 3 amb paraules pròpies',
                            detall: '1) Què és la Netiqueta? (Explica-ho amb les teues paraules, NO val copiar i apegar!). 2) Quants passos apareixen a la web? 3) Quins 3 creus que són els més importants i per què?',
                            casella: 'He contestat les preguntes 1, 2 i 3 amb les meues pròpies paraules.'
                        },
                        {
                            num: 4,
                            titol: 'Capturar la imatge que més t\'agrade (Pregunta 4)',
                            detall: 'Fes una captura de pantalla de la il·lustració de Netiqueta que més t\'haja agradat del web i apega-la dins del teu document de Word.',
                            casella: 'He afegit la captura de la meua imatge favorita de la web.'
                        },
                        {
                            num: 5,
                            titol: 'Guardar i entregar a Aules',
                            detall: 'Revisa el format del document, guarda\'l i puja\'l a l\'Activitat 10 d\'Aules.',
                            casella: 'He revisat i entregat el document a Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'classificador',
                        titol: '1. Classificador: Bona Netiqueta vs Mala Netiqueta',
                        instruccions: 'Classifica cada comportament digital (1 sol intent per element):',
                        categories: ['Bona Netiqueta', 'Mala Netiqueta'],
                        elements: [
                            { nom: 'Demanar permís a un amic abans de pujar una foto on ix ell', categoria: 'Bona Netiqueta' },
                            { nom: 'Escriure un correu al professor SENCER EN MAJÚSCULES i sense saludar', categoria: 'Mala Netiqueta' },
                            { nom: 'Reenviar rumors i notícies falses sense comprovar si són veritat', categoria: 'Mala Netiqueta' },
                            { nom: 'Escriure amb educació, respectant l\'ortografia i saludant', categoria: 'Bona Netiqueta' },
                            { nom: 'Burlar-se d\'un company en un grup de WhatsApp', categoria: 'Mala Netiqueta' },
                            { nom: 'Mostrar empatia i pensar abans de publicar un comentari', categoria: 'Bona Netiqueta' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Navegació Segura (HTTPS)',
                        pregunta: 'Què indica que una pàgina web comence per «https://» (amb la «s» final i icona de cadenat)?',
                        opcions: [
                            { text: 'Que és una pàgina molt lenta.', correcta: false, explicacio: 'Fals: la «s» no té res a veure amb la lentitud.' },
                            { text: 'Que la connexió està xifrada i protegix les dades que s\'intercanvien amb el web.', correcta: true, explicacio: 'Exacte! «HTTPS» significa HyperText Transfer Protocol Secure: les dades viatgen xifrades.' },
                            { text: 'Que la pàgina només funciona en dissabte i diumenge.', correcta: false, explicacio: 'Incorrecte: funciona tots els dies i indica seguretat en la connexió.' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A11',
                numero: 11,
                etiqueta: 'Activitat 11',
                titol: 'Influencer Responsable: Anàlisi i Exposició',
                descripcio: 'Investiga què és un/a influencer, analitza com treballen amb les marques i prepara una mini-exposició de 2–3 minuts sobre el teu propi canal.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                activitatInicial: {
                    titol: '⚡ Escalfament: Pensament crític a les xarxes',
                    instruccions: 'Cada dia veiem creadors de contingut recomanant roba, videojocs o begudes:',
                    pregunta: 'Per què les marques comercials busquen col·laborar amb influencers per promocionar productes?',
                    opcions: [
                        { text: 'Perquè tenen una audiència fidel que confia en la seua opinió i poden influir en les decisions de compra.', correcta: true, explicacio: 'Exacte! Per això és fonamental tindre esperit crític i saber distingir quan un consell és sincer i quan és publicitat pagada.' },
                        { text: 'Perquè les marques no tenen pàgina web pròpia.', correcta: false, explicacio: 'Les marques tenen web, però busquen la proximitat i credibilitat dels creadors.' },
                        { text: 'Perquè la llei obliga totes les empreses a contractar youtubers.', correcta: false, explicacio: 'Fals: és una estratègia de màrqueting digital.' }
                    ]
                },
                explicacioPrevia: {
                    icon: '🎙️',
                    titol: 'Explicació Prèvia: Vols ser un/a «influencer»?',
                    subtitol: 'Recursos oficials i criteris d\'avaluació del document B1_A11 - Influencers.docx',
                    intro: 'Un/a <strong>influencer</strong> és una persona amb gran presència i credibilitat a les xarxes socials gràcies al seu coneixement sobre un tema determinat i que, per tant, té capacitat d\'influir sobre les actituds o conductes d\'altres persones.',
                    targetes: [
                        {
                            icon: '❓',
                            titol: 'Les 5 Preguntes del Document',
                            punts: [
                                '1. Com van sorgir la majoria dels influencers?',
                                '2. Què ens aporten que marca la diferència?',
                                '3. Per què les marques els busquen?',
                                '4. Característiques que ha de complir un influencer.',
                                '5. Tria un/a influencer i explica qui és i què fa.'
                            ]
                        },
                        {
                            icon: '🎤',
                            titol: 'La Gran Pregunta (Exposició 2–3 min)',
                            punts: [
                                'Si fores un/a influencer: <strong>de què parlaries? Quines accions faries? Quines xarxes utilitzaries?</strong>',
                                'Adjunta al document una <strong>imatge representativa</strong> per a projectar-la durant la teua exposició oral!'
                            ]
                        },
                        {
                            icon: '✅',
                            titol: 'Criteris d\'Avaluació',
                            punts: [
                                '<strong>Qüestionari:</strong> respostes correctes, claredat i brevetat.',
                                '<strong>Exposició:</strong> to de veu, qualitat de la presentació, imatge pertinent, organització/seqüència i ajust al temps (2–3 min).'
                            ]
                        }
                    ],
                    enllacos: [
                        { url: 'https://www.40defiebre.com/que-es/influencer', text: '40deFiebre: Què és un influencer' },
                        { url: 'https://www.iebschool.com/blog/que-es-un-influencer-marketing-digital/', text: 'IEBS: Màrqueting d\'influencers' },
                        { url: 'https://www.grupoendor.com/influencer-funcion/', text: 'GrupoEndor: Funció d\'un influencer' }
                    ]
                },
                guiaWord: {
                    icon: '📱',
                    titol: 'Guia Pràctica: Activitat 11 (Influencers)',
                    subtitol: 'Completa el document d\'Influencers a OneDrive i prepara la teua exposició',
                    arxiu: '📄 B1_A11 - Influencers.docx',
                    passos: [
                        {
                            num: 1,
                            titol: 'Copiar l\'arxiu compartit a la teua carpeta Informàtica',
                            detall: 'Busca l\'arxiu de l\'Activitat 11 a l\'apartat «Compartits» de OneDrive (o a Aules), descarrega\'l i carrega\'l dins de la teua carpeta «Informàtica» de OneDrive.',
                            enllac: { url: 'https://www.onedrive.com', text: 'Obrir OneDrive' },
                            casella: 'He guardat la meua còpia de B1_A11 - Influencers.docx a la carpeta Informàtica.'
                        },
                        {
                            num: 2,
                            titol: 'Llegir els recursos i contestar les 5 preguntes',
                            detall: 'Consulta els enllaços de l\'explicació prèvia (o investiga a Internet) i respon amb claredat, brevetat i paraules pròpies les 5 preguntes del document.',
                            casella: 'He contestat les 5 preguntes del qüestionari de forma clara i correcta.'
                        },
                        {
                            num: 3,
                            titol: 'Respondre «La gran pregunta»',
                            detall: 'Imagina el teu propi canal responsable: indica de quin tema que t\'apassiona parlaries, quines accions o tipus de contingut faries i quines xarxes socials triaries.',
                            casella: 'He redactat la resposta a «La gran pregunta» (tema, accions i xarxes).'
                        },
                        {
                            num: 4,
                            titol: 'Adjuntar la imatge representativa',
                            detall: 'Busca una imatge pertinent i de bona qualitat que represente la temàtica del teu canal i inserix-la dins del document de Word.',
                            casella: 'He seleccionat i inserit una imatge representativa al document.'
                        },
                        {
                            num: 5,
                            titol: 'Preparar l\'exposició oral (2–3 min) i entregar a Aules',
                            detall: 'Assaja la teua exposició cuidant el to de veu, l\'orde de les idees i el temps (2–3 minuts), i entrega el document final a la tasca «Activitat 11» d\'Aules.',
                            casella: 'He preparat l\'exposició de 2–3 minuts i he entregat el document a Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. Què marca la diferència en un/a Influencer?',
                        pregunta: 'Quin factor és clau perquè una persona es convertisca en un referent o influencer amb credibilitat?',
                        opcions: [
                            { text: 'Publicar mentides i insults cada dia per guanyar visites ràpides.', correcta: false, explicacio: 'Això destruïx la reputació i la credibilitat.' },
                            { text: 'Especialitzar-se en un tema que coneix o l\'apassiona, aportant valor, proximitat i constància a la seua comunitat.', correcta: true, explicacio: 'Exacte! La credibilitat naix del coneixement del tema i de la confiança amb l\'audiència.' },
                            { text: 'Comprar milers de seguidors falsos sense publicar contingut útil.', correcta: false, explicacio: 'Els comptes falsos no generen confiança ni influència real.' }
                        ]
                    },
                    {
                        tipus: 'classificador',
                        titol: '2. Rúbrica d\'Exposició i Influencer Responsable',
                        instruccions: 'Classifica cada actitud segons si suma punts a la rúbrica o és un error a evitar (1 sol intent per element):',
                        categories: ['Bona Pràctica', 'Error a Evitar'],
                        elements: [
                            { nom: 'Parlar amb to de veu clar, mirant la classe i ajustat a 2–3 minuts', categoria: 'Bona Pràctica' },
                            { nom: 'Llegir un text copiat sense entendre\'l ni mirar l\'audiència', categoria: 'Error a Evitar' },
                            { nom: 'Triar una imatge nítida que il·lustre el tema del canal', categoria: 'Bona Pràctica' },
                            { nom: 'Indicar amb transparència quan una recomanació és publicitat', categoria: 'Bona Pràctica' },
                            { nom: 'Recomanar productes perillosos o enganys només per diners', categoria: 'Error a Evitar' },
                            { nom: 'Seguir una organització clara: tema ➔ accions ➔ xarxes', categoria: 'Bona Pràctica' }
                        ]
                    }
                ]
            },
            {
                id: 'B1_A12',
                numero: 12,
                etiqueta: 'Activitat 12',
                titol: 'Test Superat: Gran Repàs Final del Bloc 1',
                descripcio: 'Repassa els 4 pilars del Bloc 1, supera este simulacre d\'entrenament web (+25 XP) i prepara\'t per traure un 10 al Test Oficial d\'Aules!',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,
                explicacioPrevia: {
                    icon: '🎓',
                    titol: 'Resum Exprés del Bloc 1 abans del Test Oficial',
                    subtitol: 'Comprova que domines els 4 blocs de coneixements abans d\'entrar a Aules',
                    targetes: [
                        {
                            icon: '🪪',
                            titol: '1. ID Digital, Outlook i Aules',
                            punts: [
                                'ID: <code>nomco1co2@alu.edu.gva.es</code> per a totes les apps GVA.',
                                'Contrasenya: mín. 8 caràcters, 1 majúscula, 1 minúscula i 1 número.',
                                'Aules: usuari = NIA; entregar sempre polsant «Guarda els canvis».'
                            ]
                        },
                        {
                            icon: '☁️',
                            titol: '2. OneDrive i Word',
                            punts: [
                                'Accés des dels 9 puntets d\'Outlook o <code>onedrive.com</code>.',
                                'Carpetes ordenades: Curs ➔ Assignatures ➔ noms clars.',
                                'Connexió d\'Aules amb bloc Microsoft + Esdeveniments pròxims.'
                            ]
                        },
                        {
                            icon: '🛡️',
                            titol: '3. Identitat, Petjada i Ciberseguretat',
                            punts: [
                                'Àlies + Avatar protegeixen la privadesa.',
                                'Petjada digital, Dret a l\'Oblit (RGPD) i ignorar els Trolls.',
                                'Ciberassetjament: guardar proves i avisar pares/professors.'
                            ]
                        },
                        {
                            icon: '🤝',
                            titol: '4. Netiqueta i Influencers',
                            punts: [
                                'Netiqueta: respecte, empatia, no escriure en majúscules, demanar permís.',
                                'Webs segures <code>https://</code>, evitar Wi-Fi obertes, actualitzar software.',
                                'Influencers: credibilitat, esperit crític i publicitat transparent.'
                            ]
                        }
                    ]
                },
                guiaWord: {
                    icon: '📝',
                    titol: 'Guia Pràctica: Activitat 12 (Preparació i Test a Aules)',
                    subtitol: 'Completa els passos i supera el simulacre davall abans de fer el test a Aules',
                    arxiu: '🏫 Aules → Test Bloc 1',
                    passos: [
                        {
                            num: 1,
                            titol: 'Repassar les 4 targetes resum del Bloc 1',
                            detall: 'Llig amb calma el resum exprés de dalt i assegura\'t que no tens cap dubte sobre ID Digital, OneDrive, petjada digital, seguretat i netiqueta.',
                            casella: 'He repassat tots els conceptes clau del Bloc 1.'
                        },
                        {
                            num: 2,
                            titol: 'Superar el Simulacre d\'Entrenament (just ací davall)',
                            detall: 'En marcar este últim pas es desbloquejarà el simulacre de 6 preguntes (fins a +25 XP Web proporcionals a la nota). Pensa bé cada resposta: 1 sol intent definitiu!',
                            casella: 'Estic preparat/da per a fer el simulacre i després respondre el Test Oficial d\'Aules.'
                        }
                    ]
                },
                activitatsAvaluacio: [
                    {
                        tipus: 'quiz',
                        titol: '1. Identitat Digital de Conselleria',
                        pregunta: 'Quin format té el correu oficial de la Identitat Digital de l\'alumnat valencià?',
                        opcions: [
                            { text: 'nomco1co2@alu.edu.gva.es', correcta: true, explicacio: 'Exacte! És la Identitat Digital oficial per a tota l\'etapa educativa.' },
                            { text: 'nom@gmail.com', correcta: false, explicacio: 'Això és un correu privat de Google, no la ID oficial de Conselleria.' },
                            { text: 'nia@aules.es', correcta: false, explicacio: 'El NIA s\'usa com a usuari d\'Aules, però el correu ID acaba en @alu.edu.gva.es.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '2. Contrasenyes i Recuperació',
                        pregunta: 'Si oblides la contrasenya de la teua Identitat Digital, on pots consultar la «clau de recuperació»?',
                        opcions: [
                            { text: 'Buscant-la a Google Imatges.', correcta: false, explicacio: 'Mai! Les claus personals no són públiques a Google.' },
                            { text: 'A Web Família (junt amb la teua data de naixement).', correcta: true, explicacio: 'Correcte! Web Família mostra la clau de recuperació per restablir-la a Outlook.' },
                            { text: 'A la configuració del fons de pantalla.', correcta: false, explicacio: 'Fals: el fons de pantalla no guarda contrasenyes.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '3. Emmagatzematge al Núvol',
                        pregunta: 'Quina és la millor estructura de carpetes al teu OneDrive per a no perdre mai cap treball del curs?',
                        opcions: [
                            { text: 'Deixar tots els arxius solts a l\'arrel sense carpetes.', correcta: false, explicacio: 'Així es barregen totes les assignatures i es fa impossible trobar res.' },
                            { text: 'Carpeta del Curs actual ➔ Subcarpetes per a cada assignatura (ex: Informàtica) ➔ Fitxers amb nom clar.', correcta: true, explicacio: 'Perfecte! És l\'estructura ordenada que hem creat a l\'Activitat 4.' },
                            { text: 'Crear una carpeta nova cada dia amb el nom «Nova carpeta (7)».', correcta: false, explicacio: 'Només genera desordre i confusió.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '4. Petjada Digital i Dret a l\'Oblit',
                        pregunta: 'Què és la petjada digital?',
                        opcions: [
                            { text: 'El lector d\'empremta dactilar del telèfon mòbil.', correcta: false, explicacio: 'Això és un sensor biomètric físic, no la petjada digital a Internet.' },
                            { text: 'El rastre d\'informació que deixem a Internet amb les nostres búsquedes, comentaris, fotos i likes.', correcta: true, explicacio: 'Exacte! És permanent i forma part de la nostra reputació online.' },
                            { text: 'Un virus que esborra els documents de Word.', correcta: false, explicacio: 'Fals: no és cap virus.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '5. Protecció de la Identitat Digital',
                        pregunta: 'Quina d\'estes accions POSA EN PERILL la teua Identitat Digital?',
                        opcions: [
                            { text: 'Actualitzar el sistema operatiu i les aplicacions del mòbil.', correcta: false, explicacio: 'Al contrari! Actualitzar tanca forats de seguretat.' },
                            { text: 'Usar contrasenyes llargues i diferents en cada servici.', correcta: false, explicacio: 'Això és una excel·lent mesura de protecció.' },
                            { text: 'Connectar-te a una Wi-Fi pública oberta sense protecció per introduir contrasenyes o dades bancàries.', correcta: true, explicacio: 'Exacte! En xarxes públiques obertes algú podria interceptar les teues dades.' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '6. Netiqueta i Convivència',
                        pregunta: 'Quina d\'estes normes forma part de la bona Netiqueta a Internet?',
                        opcions: [
                            { text: 'Pujar fotos dels companys sense preguntar-los abans.', correcta: false, explicacio: 'Error! Sempre cal demanar permís abans de publicar imatges d\'altres persones.' },
                            { text: 'Tractar els altres amb respecte i empatia, evitar majúscules cridant i no difondre informació falsa.', correcta: true, explicacio: 'Molt bé! Ja estàs 100% preparat/da per a traure una gran nota al Test Oficial d\'Aules!' },
                            { text: 'Alimentar els trolls responent amb més insults.', correcta: false, explicacio: 'Fals: als trolls se\'ls ignora, es bloquegen i es reporten.' }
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
                            detall: 'Dins de l\'apartat d\'Introducció, busca per Internet (o en un diccionari) i redacta amb les teues pròpies paraules què és: Dispositiu digital, Ordinador i Informàtica.',
                            revelarConceptes: 'al_marcar',
                            casella: 'He buscat i redactat amb les meues paraules les definicions de: Dispositiu Digital, Ordinador i Informàtica.'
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
                descripcio: 'Obrim l\'ordinador per dins i per fora: definix què és el Hardware i crea els subapartats de Unitat Central, Perifèrics i Unitats d\'Emmagatzematge al teu document de treball.',
                punts: 25,
                aulesPunts: 50,
                puntsTotals: 75,

                // 1. Escalfament / Activitat inicial de diagnòstic abans d'obrir el Word
                activitatInicial: {
                    titol: '⚡ Escalfament: Què és Hardware i què no ho és?',
                    instruccions: 'Abans d\'obrir el teu document a OneDrive, posa a prova el teu instint informàtic:',
                    pregunta: 'Quina d\'estes opcions està formada ÚNICAMENT per elements de Hardware (Maquinari)?',
                    opcions: [
                        { text: 'Windows, Google Chrome, Microsoft Word i WhatsApp.', correcta: false, explicacio: 'Això són programes i aplicacions (Software/Programari): no els podem tocar físicament.' },
                        { text: 'La Placa Base, el Microprocessador, la Memòria RAM, el teclat i una memòria USB.', correcta: true, explicacio: 'Exacte! El Hardware (o Maquinari) és tot el conjunt de components físics i tangibles que formen un ordinador.' },
                        { text: 'Una foto en JPG, el teu document .docx i una contrasenya segura.', correcta: false, explicacio: 'Són arxius i dades digitals que es guarden dins del maquinari, però no són components físics.' }
                    ]
                },

                // 1.5. Explicació Prèvia: mapa visual dels 3 grans subapartats del Repte 2
                explicacioPrevia: {
                    icon: '🔧',
                    titol: 'Explicació Prèvia: Les 3 Grans Famílies del Hardware',
                    subtitol: 'Mapa ràpid dels continguts que desenvoluparàs en este repte dins del teu document',
                    intro: 'El <strong>Hardware (o Maquinari)</strong> és la part física de l\'ordinador: totes les peces electròniques, cables i dispositius que podem veure i tocar. Per a estudiar-lo amb ordre el dividirem en <strong>3 subapartats</strong>:',
                    targetes: [
                        {
                            icon: '🧠',
                            titol: '1. Unitat Central (Interior)',
                            punts: [
                                '<strong>Placa Base:</strong> el gran circuit on es connecten i comuniquen totes les peces.',
                                '<strong>Microprocessador (CPU):</strong> el «cervell» que executa instruccions i càlculs.',
                                '<strong>Memòria RAM:</strong> memòria de treball molt ràpida i <em>volàtil</em> (es buida en apagar).',
                                '<strong>Ports:</strong> connectors per a cables i dispositius (USB, HDMI, Ethernet RJ-45, Jack...).'
                            ]
                        },
                        {
                            icon: '🖱️',
                            titol: '2. Perifèrics (Exterior)',
                            punts: [
                                '<strong>Entrada:</strong> introdueixen dades a l\'equip (teclat, ratolí, micròfon, webcam, escàner).',
                                '<strong>Eixida:</strong> mostren resultats a l\'usuari (monitor, altaveus, auriculars, impressora).',
                                '<strong>Mixtes:</strong> fan entrada i eixida alhora (pantalla tàctil, impressora multifunció, ulleres VR).'
                            ]
                        },
                        {
                            icon: '💾',
                            titol: '3. Unitats d\'Emmagatzematge',
                            punts: [
                                '<strong>Discs Durs (HDD i SSD):</strong> emmagatzematge principal (magnètic en plats o electrònic molt ràpid).',
                                '<strong>Discs Òptics:</strong> CD, DVD i Blu-ray, que es lligen i graven amb un raig làser.',
                                '<strong>Memòries USB (Pendrives):</strong> memòria flash portàtil de butxaca i sense peces mòbils.'
                            ]
                        }
                    ],
                    alerta: 'No confongues mai la <strong>Memòria RAM</strong> (temporal i volàtil: s\'esborra en apagar l\'ordinador) amb les <strong>Unitats d\'Emmagatzematge</strong> (permanents: guarden les teues fotos, treballs i sistema operatiu encara que no hi haja electricitat).'
                },

                // 2. Guia oficial de treball en Word amb caselles integrades (basada en B2 - Repte 2.pdf)
                guiaWord: {
                    icon: '📝',
                    titol: 'Guia Oficial de Treball en Word (OneDrive)',
                    subtitol: 'Continua el teu document acumulatiu del Repte 1, completa els 8 passos i entrega\'l a Aules',
                    arxiu: 'Dispositius Digitals.docx (continuació B2R1)',
                    passos: [
                        {
                            num: 1,
                            titol: 'Crear el nou apartat «Hardware (o Maquinari)»',
                            detall: 'Obri a la carpeta «Informàtica» del teu OneDrive el document que vas crear al Repte 1. Al final de l\'apartat d\'Introducció, inserta un Salt de Pàgina (Ctrl + Retorn) i crea un nou punt principal anomenat «Hardware» (o «Hardware (Maquinari)») amb el mateix format i estil «Títol 1» que vas utilitzar en «Introducció».',
                            consell: 'Mantindre exactament els mateixos estils (Títol 1 per a apartats grans i Títol 2 per a subapartats) farà que la Taula de Continguts s\'actualitze sola i sense errades.',
                            casella: 'He obert el meu document del Repte 1 i he creat l\'apartat «Hardware» amb estil Títol 1 coherent amb «Introducció».'
                        },
                        {
                            num: 2,
                            titol: 'Definició de Hardware',
                            detall: 'Just davall del títol «Hardware», busca i escriu amb claredat la definició de Hardware (Maquinari). Consulta les targetes de suport ací baix per a inspirar-te i redactar-ho amb les teues pròpies paraules:',
                            revelarConceptes: true,
                            casella: 'He escrit la definició clara i correcta de Hardware.'
                        },
                        {
                            num: 3,
                            titol: 'Subapartat: Unitat Central (+ Ports i Imatges)',
                            detall: 'Crea un subapartat (estil «Títol 2») anomenat «Unitat Central». Explica què és i definix les seues 4 parts principals: Placa Base, Microprocessador, Memòria RAM i Ports. Respecte als Ports, a més de definir-los, posa exemples reals (USB, HDMI, Ethernet RJ-45, Jack...). Afegeix imatges nítides de cadascun dels components!',
                            consell: 'Redimensiona sempre les imatges des de les cantonades per no deformar-les i posa un peu o títol breu a cada component perquè quede molt net.',
                            casella: 'He creat «Unitat Central» amb Placa Base, Microprocessador, Memòria RAM, Ports (amb exemples) i imatges de cadascun.'
                        },
                        {
                            num: 4,
                            titol: 'Subapartat: Perifèrics (Entrada, Eixida i Mixtes)',
                            detall: 'Crea un altre subapartat (estil «Títol 2») anomenat «Perifèrics». Busca i explica què són els perifèrics i definix els 3 tipus principals: Entrada, Eixida i Mixtes. Posa diversos exemples de cada tipus i mostra imatges de cadascun dels perifèrics.',
                            consell: 'Pots organitzar cada tipus amb un xicotet subtítol (Títol 3 o negreta) i una llista amb pics perquè siga molt fàcil de llegir.',
                            casella: 'He creat «Perifèrics» definint Entrada, Eixida i Mixtes, amb exemples i imatges de cada tipus.'
                        },
                        {
                            num: 5,
                            titol: 'Subapartat: Unitats d\'Emmagatzematge (Definició i Funcionament)',
                            detall: 'Crea un tercer subapartat (estil «Títol 2») anomenat «Unitats d\'Emmagatzematge». Busca què són, definix i explica COM FUNCIONEN els 3 tipus principals: Discs Durs (HDD/SSD), Discs Òptics (CD/DVD/Blu-ray) i Memòries USB. Posa exemples de cada tipus i inserta imatges de cadascuna de les unitats.',
                            consell: 'Recorda indicar com guarda les dades cadascuna: magnetisme (HDD), xips de memòria flash/electrònica (SSD i USB) i raig làser (Discs Òptics).',
                            casella: 'He creat «Unitats d\'Emmagatzematge» explicant com funcionen Discs Durs, Discs Òptics i Memòries USB, amb exemples i imatges.'
                        },
                        {
                            num: 6,
                            titol: 'Format coherent i neteja de text copiat d\'Internet',
                            detall: 'Revisa tot l\'apartat de Hardware: assegura\'t d\'usar la mateixa lletra, mida i color que al Repte 1. Si has copiat alguna informació d\'Internet, elimina enllaços blaus, subratllats, fons grisos i referències com «[1]» o «[editar]».',
                            consell: 'En Word, usa «Apegar només text» (Ctrl + Maj + V) o selecciona el text apegat i polsa el botó d\'esborrar format perquè s\'adapte al teu document.',
                            casella: 'He revisat l\'ortografia i la coherència del format (mateixa font i mida, sense enllaços blaus ni referències d\'Internet).'
                        },
                        {
                            num: 7,
                            titol: 'Actualitzar la Taula de Continguts (Pàgina 2)',
                            detall: 'Torna a la pàgina 2 (l\'índex automàtic del document), fes clic sobre la Taula de Continguts i polsa «Actualitzar taula» ➔ «Actualitzar tota la taula». Comprova que ara apareix «Hardware» i els 3 subapartats amb els números de pàgina correctes!',
                            casella: 'He anat a la pàgina de l\'índex i he actualitzat la Taula de Continguts automàtica.'
                        },
                        {
                            num: 8,
                            titol: 'Guardar i Entregar el document a Aules',
                            detall: 'Comprova que tots els canvis estan guardats al teu OneDrive (pots descarregar una còpia .docx) i entrega el document actualitzat a la tasca «Repte 2» d\'Aules.',
                            casella: 'He guardat el document complet i l\'he entregat a la tasca del Repte 2 d\'Aules.'
                        }
                    ]
                },

                // 3. Conceptes de suport teòric (mostrats al pas 2 amb revelarConceptes: true)
                teoria: {
                    definicions: [
                        { terme: 'Hardware (Maquinari)', desc: 'Conjunt de totes les parts físiques, elèctriques i electròniques d\'un sistema informàtic (caixa, placa base, CPU, memòries, pantalla, teclat, cables...). En resum: tot allò que es pot veure i tocar.' },
                        { terme: 'RAM (Volàtil) vs Emmagatzematge', desc: 'La Memòria RAM guarda temporalment els programes oberts però s\'esborra en apagar l\'equip; les Unitats d\'Emmagatzematge (HDD, SSD, USB) conserven les dades de manera permanent sense electricitat.' },
                        { terme: 'Com Funcionen les Unitats', desc: 'Els discs durs HDD graven dades magnèticament en plats giratoris; els SSD i les memòries USB usen xips de memòria flash sense peces mòbils; els discs òptics (CD, DVD, Blu-ray) es lligen i graven amb un raig làser.' }
                    ]
                },

                // 4. Activitats de resum i avaluació final (1 sol intent, desbloquejades en acabar la guia)
                activitatsAvaluacio: [
                    {
                        tipus: 'emparellar',
                        titol: '1. Taller: Munta la Unitat Central',
                        instruccions: 'Relaciona cada component intern de la Unitat Central amb la seua funció exacta (1 sol intent per fila):',
                        parelles: [
                            { concepte: 'Microprocessador (CPU)', definicio: 'El cervell de l\'ordinador: executa instruccions i fa milions de càlculs per segon' },
                            { concepte: 'Placa Base (Motherboard)', definicio: 'La gran placa de circuits on es connecten i comuniquen tots els components' },
                            { concepte: 'Memòria RAM', definicio: 'Memòria de treball molt ràpida i volàtil que s\'esborra en apagar l\'equip' },
                            { concepte: 'Ports de connexió', definicio: 'Connectors (USB, HDMI, Ethernet, Jack...) per enllaçar cables i dispositius externs' },
                            { concepte: 'Disc Dur / SSD', definicio: 'Unitat que guarda el sistema operatiu i els teus arxius de forma permanent' }
                        ]
                    },
                    {
                        tipus: 'classificador',
                        titol: '2. Classificador de Perifèrics (Entrada, Eixida o Mixt)',
                        instruccions: 'Classifica cada perifèric segons el sentit de la informació (1 sol intent per element):',
                        categories: ['Entrada', 'Eixida', 'Mixt'],
                        elements: [
                            { nom: 'Teclat', categoria: 'Entrada' },
                            { nom: 'Monitor / Pantalla convencional', categoria: 'Eixida' },
                            { nom: 'Pantalla tàctil (mòbil o tauleta)', categoria: 'Mixt' },
                            { nom: 'Ratolí òptic', categoria: 'Entrada' },
                            { nom: 'Impressora multifunció (amb escàner)', categoria: 'Mixt' },
                            { nom: 'Altaveus', categoria: 'Eixida' },
                            { nom: 'Micròfon', categoria: 'Entrada' },
                            { nom: 'Impressora tradicional (només imprimix)', categoria: 'Eixida' },
                            { nom: 'Ulleres de Realitat Virtual amb sensors', categoria: 'Mixt' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '3. Ports de Connexió a la Pràctica',
                        pregunta: 'Quina d\'estes combinacions relaciona correctament cada port amb el seu ús principal?',
                        opcions: [
                            { text: 'HDMI = vídeo i àudio en alta definició; Ethernet (RJ-45) = xarxa/Internet per cable; USB = perifèrics i memòries externes.', correcta: true, explicacio: 'Molt bé! Són tres dels ports més importants que trobaràs en ordinadors de sobretaula i portàtils.' },
                            { text: 'HDMI = només corrent elèctric; USB = només internet per fibra; Jack = vídeo 4K.', correcta: false, explicacio: 'Incorrecte: el Jack és per a àudio (auriculars/micròfon), HDMI porta vídeo i àudio, i USB connecta perifèrics i emmagatzematge.' },
                            { text: 'Tots els ports d\'un ordinador tenen la mateixa forma i serveixen per a endollar qualsevol cable.', correcta: false, explicacio: 'Fals: cada port té una forma i una funció específica per a evitar connexions errònies.' }
                        ]
                    },
                    {
                        tipus: 'emparellar',
                        titol: '4. Com Funcionen les Unitats d\'Emmagatzematge?',
                        instruccions: 'Emparella cada unitat d\'emmagatzematge amb la seua tecnologia de funcionament (1 sol intent per fila):',
                        parelles: [
                            { concepte: 'Disc Dur tradicional (HDD)', definicio: 'Grava dades magnèticament sobre plats metàl·lics que giren a gran velocitat' },
                            { concepte: 'Disc d\'Estat Sòlid (SSD)', definicio: 'Utilitza xips de memòria electrònica molt ràpids i silenciosos sense peces mòbils' },
                            { concepte: 'Discs Òptics (CD, DVD, Blu-ray)', definicio: 'Lligen i graven la informació mitjançant un raig làser sobre la superfície del disc' },
                            { concepte: 'Memòria USB (Pendrive)', definicio: 'Dispositiu portàtil de memòria flash de butxaca que es connecta al port USB' }
                        ]
                    },
                    {
                        tipus: 'quiz',
                        titol: '5. Actualització de la Taula de Continguts',
                        pregunta: 'Després d\'afegir l\'apartat «Hardware» (Títol 1) i els seus 3 subapartats (Títol 2) al teu document, què has de fer a la pàgina 2 abans d\'entregar-lo a Aules?',
                        opcions: [
                            { text: 'Esborrar la pàgina 2 perquè ja tenim prou text al treball.', correcta: false, explicacio: 'Mai! L\'índex és fonamental a la rúbrica i ha de correspondre sempre amb tot el contingut del treball.' },
                            { text: 'Escriure a mà els nous títols i inventar els números de pàgina amb puntets.', correcta: false, explicacio: 'No cal fer-ho a mà: precisament per això hem utilitzat els estils Títol 1 i Títol 2!' },
                            { text: 'Clicar sobre la Taula de Continguts i polsar «Actualitzar taula» ➔ «Actualitzar tota la taula».', correcta: true, explicacio: 'Exacte! En 2 clics Word incorpora automàticament «Hardware», «Unitat Central», «Perifèrics» i «Unitats d\'Emmagatzematge» amb les seues pàgines reals.' }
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
