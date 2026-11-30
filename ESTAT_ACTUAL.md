# Estat del Projecte i Full de Ruta

**Projecte:** Plataforma Web Educativa - *Taller de Relacions Digitals Responsables (1r ESO)*  
**Centre:** IES Benigasló (Curs 2026-2027)  
**Professors:** Jordi Daròs i Alfonso  
**Data d'actualització:** 30 de novembre de 2026 (14:35)

---

## 📌 Estat Actual de la Plataforma

0. **Actualitzacions recents (30/11/2026 — Sessió centre, pendent de commit a casa via GitHub Desktop):**
   - **Adaptació Lingüística Completa al Valencià:** Substituïts tots els casos de *lliurar/cercar/desar* per **entregar/buscar/guardar** i unificades formes valencianes (*este/esta*, *mantindre/tindre*, *apegar*, *polsar*, *aprén*, *dona*, *dos*, *xicotet*, *mida*, *eres*) a tots els mòduls i a `bundle.js`.
   - **Correcció de l'Escape Room (`B1_FINAL`) i Tour (`B1_R0`):** Implementat el mètode que faltava `sound.playLevelUp()` a `js/audio.js`, que bloquejava amb error els botons inferiors de canvi de fase (`Avançar a la Fase 2/3/4`) i l'entrega final. Afegit desplaçament suau cap amunt en canviar de fase i corregit el botó `🔒 Tots Tancats (0)` de mecanografia a `admin.js`.
   - **Base de Dades Supabase v2.0 Operativa:** Executat i verificat `supabase_schema.sql` (14 taules + `vista_resum_alumnes`) al projecte `jxscssjkcnvjlilftdom.supabase.co`, amb sincronització completa a `supabaseClient.js` i `state.js` (usuaris, tasques entregades, insígnies, XP, monedes i beneficis) i clau pública (*Publishable Key*) configurada per defecte.
   - **Mur d'Accés Obligatori (*Login Gate*), Simulació Virtual i Gestió d'Usuaris:** Portada d'accés obligatòria sense cap botó ni clau de prova; validació estricta contra Supabase; botó `🧪 Demo Avançat` al Panell Docent per simular un alumne avançat virtual que mai apareix als rànquings; modal `✏️` d'edició/baixa d'alumne; importació directa en format nadiu d'Ítaca (`COGNOMS, NOM` + `Nia : ...` respectant comes i actualitzant noms existents per NIA); botó `⬆️ Pujar Alumnes Locals a Supabase`; i nova pestanya `🔐 Usuaris i Accés` per canviar contrasenyes docents i gestionar professors.
   - **Càrrega d'Alumnat Real Iniciada:** Els 17 alumnes de la classe **FG** (1r F i 1r G) ja estan carregats i guardats a Supabase i els usuaris de prova locals han sigut eliminats. Pendents de carregar/actualitzar a Supabase: classe **BCE** (1r B, C i E) i **AD** (1r A i D, Alfonso), i canviar les contrasenyes inicials docents.
   - **Pròxim bloc de treball (en continuar des de casa):** 1) Fer commit i push dels canvis amb GitHub Desktop; 2) Acabar de carregar BCE/AD i canviar contrasenyes docents; 3) Revisar/dissenyar els emblemes de nivell (N1–N12), les insígnies faltants (Blocs 4 i 5) i homogeneïtzar les existents + sincronitzar `insignies_cataleg` a Supabase.

1. **Configuració de Blocs i Detecció Dinàmica del Bloc Actiu (Nou):**
   - **Bloc 1 establit com a Actiu:** El Bloc 1 (Identitat Digital) està marcat amb la insígnia `ACTIU` i `⭐ Tema Actual (Reptes Oberts)`.
   - **Tancament inicial de tasques del Bloc 2:** La tasca `B2_R1` està inicialment tancada a tots els grups, de manera que l'alumnat es focalitza en el Tour Virtual (`B1_R0`) i en l'Escape Room (`B1_FINAL`).
   - **Detecció Automàtica del Bloc Actiu:** La plataforma determina dinàmicament quin és el Bloc Actiu analitzant de forma descendent quin és l'últim bloc que conté reptes desbloquejats pel professor. Així, quan el professor obri el Repte 1 del Bloc 2, el sistema passarà automàticament a mostrar el Bloc 2 com a Actiu.

2. **Gimnàs de Mecanografia en Preparació (Actualitzat):**
   - **Nivells tancats per defecte (Nivell 0):** Tots els nivells estan inicialment bloquejats (`🔒`) per a permetre al professor revisar i ampliar els textos dels exercicis.
   - **Avís Pedagògic:** Es mostra un bàner informatiu indicant que el gimnàs estarà disponible pròximament quan el professor finalitze l'adaptació dels continguts.
   - **Control Docent Ampliat:** Des del Panell Docent es pot triar ràpidament entre `🔒 Tots Tancats (0)`, `🎯 Bloc 1 (1-5)`, `🔓 Bloc 2 (1-10)` o `🏆 Bloc 3 (1-15)`, a més de l'ajust manual pas a pas (+1 / -1).

3. **Podi del Rànquing Optimitzat (Millorat):**
   - S'ha ampliat l'amplària del contenidor del podi (`max-w-2xl`) i les altures mínimes de les columnes (1r: 185-210px, 2n: 160-180px, 3r: 150-170px).
   - Els noms i àlies de l'alumnat ja no es tallen al 3r lloc: s'inclou visualització de grup, nivell i puntuació XP clara i proporcionada.

4. **Navegació i Barra Superior (Navbar) Ultra-Compacta (Millorat):**
   - **Unificació a 1 sola paraula:** S'ha substituït «🗺️ Missió i Reptes» pel nom més directe i natural: **`🗺️ Reptes`** (i «⌨️ Gimnàs», «🏆 Rànquing», «🏅 Vitrina»).
   - **Reorganització del Progrés d'XP:** El text indicatiu dels punts que falten per a pujar de nivell s'ha traslladat **just a sota de la mini barra de progrés**, evitant qualsevol tall de text i estalviant amplària horitzontal.
   - **Protecció contra desbordaments:** S'ha assegurat `flex-nowrap` amb controls d'ajust que eviten que la barra es trenque quan apareix el botó `⬅️ Arrere`.

5. **Tour Virtual i Sistema de Monedes (Actualitzat):**
   - Adaptat el Pas 1 amb els nous enllaços d'una sola paraula i la nova posició dels punts XP.
   - Adaptat el Pas 2 amb el Tauler de Reptes i el Bloc 1 com a actiu.
   - Adaptat el Pas 5 indicant que el Gimnàs s'obrirà pròximament en blocs de 5 en 5.
   - Adaptat el Pas 6 (Monedes Digitals): eliminades les quantitats altes (25, 50 XP). S'explica que les monedes són poques i preuades (s'aconsegueixen d'1 en 1 o de 2 en 2) i que els privilegis d'aula tindran costos reduïts de **1 o 2 monedes**.

6. **Navegació Bidireccional i Historial Web (Completat):**
   - **Suport Natiu per a l'Historial del Navegador:** Routing automàtic basat en hash (`#/dashboard`, `#/repte/id`, `#/mecanografia`, `#/ranquing`, `#/vitrina`, `#/admin`) que permet a l'alumnat i professorat utilitzar la fletxa «Arrere» i «Avant» del propi navegador sense sortir mai de la plataforma web.
   - **Botó físic «⬅️ Arrere»:** Present a la barra superior (Navbar) i a les capçaleres de totes les pantalles interiors per a tornar directament a la tasca anterior sense perdre el context.
   - **Doble Opció al Modal de Novetats de Login:**
     - Botó `🚀 Tornar a la Missió` (porta a la vista principal / Tauler).
     - Botó `🏆 Veure la Vitrina` (permet anar a explorar les noves medalles i triar quina destacar).

2. **Tour Virtual de Benvinguda Ampliat i Enriquit (`B1_R0` - 🏆 +25 XP):**
   - **Recorregut interactiu en 6 estacions amb captures/mockups visuals integrats:**
     - **Estació 1 (Barra Superior i Privadesa):** Explicació detallada d'esquerra a dreta (Logotip ⚡, enllaços centrals, control de so, avatar, rang N1-N12, ⭐ insígnia destacada pública i clarificació de privadesa: es mostra l'Àlies i Grup, mai el nom real ni el NIA). A més, inclou una **Mini Activitat Interactiva de Relacionar** on l'alumnat ha d'emparellar 8 elements de la barra amb la seua funció real amb feedback immediat.
     - **Estació 2 (Tauler de la Missió i Accés Ràpid):** Mockup del Tauler, explicació de com s'accedeix, botó Hero d'acció ràpida superior (`🚀 Començar el Repte de hui ➔`) i navegació pels 5 blocs del curs.
     - **Estació 3 (La Vitrina d'Insígnies i Medalla Destacada ⭐):** Indicació visual d'on polsar a la barra per a entrar-hi (botó «🏅 Vitrina» o sobre l'emblema/estrela), col·lecció de 60 medalles amb aures i ús del botó `⭐ Destacar`.
     - **Estació 4 (Rànquing de l'Aula i Filtres):** Podi de 3 columnes, accés des de «🏆 Rànquing» i explicació de tots els filtres de la Vitrina (Totes, Meues, Nivells, Blocs, Curriculars) i del Rànquing (Global, Classe i Grup).
     - **Estació 5 (Gimnàs de Mecanografia i Normes d'Aula):** Explicació d'accés, recordatori de la norma d'aula estricta (sols per a qui ja ha acabat les tasques de classe) i presentació dels 15 nivells progressius.
     - **Estació 6 (Sistema de Monedes Digitals i Privilegis d'Aula - Pròximament 🪙):** Explicació pedagògica del saldo paral·lel de *CiberCoins*, principi inviolable (mai resten punts XP ni fan baixar de rang) i exemples de privilegis cooperatius de classe.
   - **Qüestionari ampliat de 5 preguntes:** Avaluació de consolidació amb explicacions detallades i concessió dels +25 XP.

3. **Control Docent de Nivells del Gimnàs de Mecanografia (100% Operatiu):**
   - **Gestor al Panell Docent:** El professor pot desbloquejar els 15 nivells disponibles en blocs de 5 en 5 (`Bloc 1: 1 a 5`, `Bloc 2: 1 a 10`, `Bloc 3: 1 a 15`) o amb botons d'ajust manual pas a pas (+1 / -1).
   - **Bloqueig actiu al Gimnàs:** L'alumnat només pot accedir als nivells autoritzats pel professor. Els nivells tancats mostren un cadenat `🔒` i un avís pedagògic informant del bloc disponible.

4. **Escape Room Digital: El Pont entre Blocs (`B1_FINAL` - 🏆 +50 XP):**
     - **Fase 1 (El Desxifrador):** Sopa de lletres interactiva (10x10) amb 6 definicions oficials del PDF del Bloc 1 (*Netiqueta*, *Avatar*, *OneDrive*, *Outlook*, *Aules*, *Àlies*). Detecció de clic inicial i final en horitzontal/vertical, ressaltat en verd brillant i desbloqueig de la fase següent.
     - **Fase 2 (Mestre de OneDrive i Word):** Reconstrucció interactiva de l'arbre de carpetes (`OneDrive` ➔ `2026-2027` ➔ `Informàtica` ➔ `B1A5_HorariDigital.docx`), 5 preguntes sobre els menús de Word (*Inserir* vs *Inici*), emparellament de dreceres de teclat (*Ctrl+C*, *Ctrl+V*, *Ctrl+Z*, *Ctrl+X*) i criteris d'arxiu net.
     - **Fase 3 (El Gran Classificador):** Classificació interactiva de 8 elements entre Hardware i Software, i 8 elements entre Sistemes Operatius (SSOO) i Aplicacions (Apps).
     - **Fase 4 (Test de Mestria):** 10 preguntes oficials de consolidació sobre identitat digital, seguretat, eines de la Conselleria i arquitectura bàsica. Nota sobre 10 i atorgament automàtic dels +50 XP.
   - **Hero Dinàmic Intel·ligent:** El botó superior del Tauler guia l'alumne pas a pas:
     - Si no ha fet el Tour: `🚀 Pas 1: Començar el Tour Virtual (+25 XP) ➔`
     - Si ja ha fet el Tour però no l'Escape: `🚀 Pas 2: Entrar a l'Escape Room (+50 XP) ➔`
     - Si ja ha superat ambdós: `🚀 Començar el Repte 1: B2_R1 ➔`
   - **Persistència de Fases:** El progrés a l'Escape Room es guarda de manera autònoma en `localStorage` (i Supabase si està connectat) per a no perdre mai les fases assolides.

2. **Repte 1 del Bloc 2 (100% completat i testat):**
   - Activitat inicial de diagnòstic (ordinadors en electrodomèstics).
   - Guia de treball pas a pas per al document de Word amb casella de verificació integrada en cada pas.
   - Targetes de suport conceptual revelades en el Pas 5 (Informàtica, Ordinador, Dispositiu Digital).
   - Test d'avaluació final bloquejat fins a completar la guia.
   - Respostes bloquejades a 1 sol intent per evitar assaig-error i generar nota numèrica oficial sobre 10.
   - Textos unificats en valencià normatiu (*guardar/guardat*).

2. **Tauler de l'Alumnat (Completat i Validat):**
   - **Targetes de repte compactes i dinàmiques:** Mostren directament el total de punts en joc segons el tipus de repte (`🏆 +75 XP` a Bloc 2, `🏆 +125 XP` a Bloc 3 i B4_P1, `🏆 +325 XP` a B4_P2 i B5_P1).
   - **Desglòs pedagògic transparent a l'interior:** S'especifica amb claredat la distribució de punts Web (Qüestionari/test) + Punts Aules (Lliurament Word/Projecte) per a motivar l'entrega de tasques oficials.
   - **Pestanyes sense scroll horitzontal:** Distribució en graella adaptable (`grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2`) perquè els 5 blocs siguen visibles d'un sol cop d'ull a qualsevol pantalla sense necessitat de fer scroll lateral.

3. **Sistema de Gamificació: 12 Nivells i Vitrina d'Insígnies (Recalibrat a 3.300+ XP):**
   - **Punts de les Activitats del Curs (Sincronitzats amb la Programació Oficial):**
     - **Bloc 1:** 12 activitats d'Aules a 50 XP = **600 XP**.
     - **Bloc 2:** 7 reptes (50 XP Word/Aules + 25 XP Web) = **525 XP**.
     - **Bloc 3:** 4 tasques de cerca (100 XP tasca Aules + 25 XP Web) = **500 XP** (`B3_P1` Com Buscar, `B3_P2` Disney, `B3_P3` 1945, `B3_P4` Coneix La Vall, a 125 XP cadascuna).
     - **Bloc 4:** 2 tasques de presentació = **450 XP** (`B4_P1` Presentació Meravelles a 100 Aules + 25 Web = 125 XP; `B4_P2` Presentació Pròpia a 300 Aules + 25 Web = 325 XP).
     - **Bloc 5:** Pensament computacional = **400 XP** (`B5` / `B5_P1` Code.org a 300 XP Aules + tasques web de 25 XP).
     - **Subtotal Punts Bàsics del Curs:** **2.475 XP**.
     - **Gimnàs de Mecanografia (15 nivells progressius):** 10 primers nivells a 25 XP + 5 últims nivells a 50 XP = **500 XP**. Subtotal acumulat: **2.975 XP**.
     - **Extres Pedagògics:** Kahoots trimestrals de podi (~175 XP) i mínim 3-4 insígnies especials de mèrit (Superador 50, Guardonat Equip 50, Presentador 50... = ~200 XP).
     - **Total Màxim Teòric del Curs:** **3.350 XP**, assolint els 3.275 XP amb el curs i molt pocs extres.
   - **Escala Oficial de 12 Nivells (Llindars Calibrats a 3.300+ XP):**
     - **N1: Apagat** (0 XP)
     - **N2: Encés** (100 XP)
     - **N3: Usuari** (300 XP)
     - **N4: Explorador de carpetes** (600 XP) *(Nivells 1 a 4 blindats per respectar l'estat actual)*
     - **N5: Programeta** (900 XP)
     - **N6: Admin Local** (1.200 XP)
     - **N7: Superusuari** (1.550 XP)
     - **N8: Hacker Ètic** (1.900 XP)
     - **N9: Mestre del Codi** (2.250 XP)
     - **N10: Arquitecte de Sistemes** (2.600 XP)
     - **N11: Ciberguardià Digital** (2.950 XP)
     - **N12: Llegenda Digital** (3.300+ XP)
   - **Full de Càlcul Mestre Únic:** [SISTEMA_PUNTS_I_NIVELLS.xlsx](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive%20-%20Conselleria%20d'Educaci%C3%B3/ANTIGRAVITY/26-27/ESO/INFORM%C3%80TICA_WEB/SISTEMA_PUNTS_I_NIVELLS.xlsx) amb les 4 pestanyes completament sincronitzades amb aquesta nova escala i valors.
   - **Vitrina d'Insígnies (Trofeus):**
     - S'ha eliminat el doble marc rígid interior; ara les insígnies floten amb estil trofeu neta i tenen una aura/resplendor exterior (`drop-shadow`) que ressegueix la silueta segons la seua categoria.
     - **Insígnies de Nivell / Rang:** Tractament visual exclusiu (degradat indi, etiqueta `👑 RANG N{num}`, corona d'or i visualització nítida dels punts XP requerits).
     - **Insígnia Destacada (Pública):** L'alumnat pot triar una insígnia per a destacar (`⭐ Destacar`). Aquesta insígnia és pública i visible per a tota la classe al **Rànquing**, a la **Barra Superior (Navbar)** i a la **Taula Docent**.
   - **Registre de Convivència:** 5 insígnies de penalització tractades independentment en una secció pròpia amb targeta d'Expedient Impecable.
   - **Pop-up de Celebració i Novetats en el Login:** Quan un alumne inicia sessió (o en simular-lo el professor), el sistema detecta si ha rebut noves medalles o ha pujat de rang i obri una finestra festiva amb so arpegiat (`SoundFX.playBadge()`), targeta de pujada de nivell i targetes d'insígnia amb l'XP sumat.
   - **Usuari de Prova Docent:** `TesterPro` (NIA `10829999`, clau `ies1234`), provat i validat satisfactòriament.

4. **Panell Docent de Qualificacions i Gestió d'Aula (Completat i Operatiu):**
   - **Taula de Qualificacions de 3 Columnes:**
     - `📁 Punts Aules (Bloc 1)`: amb casella interactiva per a modificar punts directament sense obrir cap formulari (Enter per a guardar automàticament).
     - `💻 Punts Plataforma (Web)`: punts guanyats en temps real amb qüestionaris i mecanografia.
     - `⚡ Total Acumulat (XP)`: sumatori transparent que determina el rang.
     - `👑 Nivell`: càlcul automàtic del rang oficial (N1 a N12) amb la seua insígnia i colors de categoria.
   - **Targetes d'estadístiques resum:** Recompte d'alumnes, total XP, sumatori d'Aules i Web, i mitjana per alumne.
   - **Cerca dinàmica:** Filtre instantani per Nom Real, NIA o Àlies.
   - **Gestor d'Insígnies i Mèrits:** Modal interactiu per alumne per a atorgar/retirar insígnies de mèrit (+XP: Mentor, Podi Kahoot, etc.) o incidències de convivència (-XP: Absent, El Troll, etc.) amb suma/resta immediata d'XP.
   - **Importador de Punts d'Aules:** Eina per a enganxar qualificacions des d'Excel o Aules (`NIA, Punts`) i actualitzar les notes en bloc.
   - **Mode «Previsualitzar com a alumne»:** Selector per a simular la plataforma com a qualsevol alumne de BCE, FG o AD. Comprova en viu els bloquejos reals de continguts de la seua classe i disposa d'un banner superior d'avís amb botó d'eixida immediata al panell docent.
   - **Assignació d'Insígnies amb Checklist Interactiva d'Alumnat:** Eina (`🏅 Insígnia en Bloc`) amb selecció d'insígnia de qualsevol categoria (Mèrits, Blocs, Activitats, Convivència), filtre per classe o grup i llista interactiva amb caselles individuals (`☑️ Tots`, `◻️ Cap`, comptador dinàmic i avís «Ja la té»). Permet al docent atorgar a tota la classe desmarcant amb 1 sol clic a l'alumne absent o a qui corresponga.
   - **Optimització d'espai i Navegació Docent Bidireccional:**
     - Suprimida la columna independent de `NIA` i la de `Nota (10)`: el NIA es mostra ara de manera neta i compacta davall del Nom Real (`Nom Real \n NIA: 10821001`), eliminant completament l'scroll horitzontal en resolucions d'aula estàndard.
     - Cel·les amb padding compactat (`px-2.5 py-2.5`) que mantenen la taula 100% visible d'un sol cop d'ull.
     - Pestanya central `👨‍🏫 Panell Docent` a la barra superior i botó `🎛️ Panell` a la fitxa d'usuari docent per a anar i vindre dels reptes al panell sense necessitat de desloguejar-se.
     - El botó de retorn del panell ara canvia de vista sense tancar la sessió docent.
   - **Exportació a CSV actualitzada:** Descarrega directament el full de càlcul amb les 3 columnes de punts, el nivell i la nota sobre 10.

5. **Desplegament i Control de Versions (GitHub Desktop):**
   - Repositori configurat directament sobre la carpeta de treball real (`INFORMÀTICA_WEB`).
   - Sincronització amb GitHub Pages (`https://jordidaros.github.io/1eso/`).
   - Codi dual mantingut en paral·lel: mòduls independents a `js/components/` i `js/data/`, i versió empaquetada a `js/bundle.js` per a execució autònoma local i web.

---

## 🚀 Tasques Prioritàries Pendents (Full de Ruta Futur)

### 1. Seguretat i Gestió d'Usuaris
- **Creació i Gestió d'Usuaris:** Eina per a donar d'alta nous estudiants/grups fàcilment.
- **Mur d'Accés Obligatori (*Login Gate*):** Portada neta d'inici de sessió obligatòria (bloquejar dashboard si no hi ha sessió) i neteja de credencials demo.

### 2. Continguts Pedagògics
- **Repte 2 del Bloc 2 (Maquinari / Hardware):** Desenvolupar el segon repte seguint l'estructura provada del Repte 1.
- **Omplir els continguts del Bloc 1 (Identitat Digital):** Desenvolupar les 12 activitats interactives del Bloc 1 per al curs que ve.
- **Bateria d'Insígnies i Descripcions:** Dissenyar les insígnies gràfiques pendents dels Blocs 4 i 5, i carregar la redacció oficial d'Aules.

### 3. Tauler de l'Alumnat i Gamificació Avançada
- **Panell de Tasques Pendents:** Vista clara per a cada estudiant per a comprovar d'un sol cop d'ull què té pendent d'entregar a Aules o fer a la web.
- **Desbloqueig Progressiu de Mecanografia:** Condicionar l'accés als 15 nivells perquè s'òbriguen de manera seqüencial o per fites de velocitat/precisió.
- **Privilegis Digitals (Monedes/Tokens a Futur):** Sistema per a bescanviar beneficis (dia de Kahoot, jocs educatius...) amb saldo paral·lel sense restar punts d'XP de nivell.

### 4. Operacions Docents i Productivitat
- **Migració manual d'Aules:** Bolcar les qualificacions i insígnies del primer trimestre a la plataforma.
- **Remote Controller d'Antigravity:** Funcionament i notificacions al mòbil per a supervisar sessions i alertes de processos finalitzats.

### 5. Criteris Lingüístics (Valencià d'Ús Habitual)
- **Substitució terminològica a tota la web:** Canviar «lliurar» per «entregar» (i derivats: *entregat*, *entrega*) i «cercar» per «buscar» (i derivats: *busca*, *buscadors*, *buscar a la xarxa*) a tots els components, reptes i qüestionaris.
