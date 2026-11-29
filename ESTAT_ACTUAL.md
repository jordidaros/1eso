# Estat del Projecte i Full de Ruta

**Projecte:** Plataforma Web Educativa - *Taller de Relacions Digitals Responsables (1r ESO)*  
**Centre:** IES Benigasló (Curs 2026-2027)  
**Professors:** Jordi Daròs i Alfonso  
**Data d'actualització:** 30 de novembre de 2026 (00:30)

---

## 📌 Estat Actual de la Plataforma

1. **Tasca Inicial i Escape Room de Consolidació del Bloc 1 (100% Operatius per al primer dia de classe):**
   - **Tour Virtual de Benvinguda (`B1_R0` - 🏆 +25 XP):**
     - Recorregut interactiu en 5 estacions: Barra superior/Perfil (Rangs N1-N12), Tauler i botó Hero d'acció ràpida, Vitrina d'Insígnies i botó «⭐ Destacar», Rànquing cooperatiu de l'aula i Gimnàs de Mecanografia (15 nivells).
     - Test de comprovació de 3 preguntes amb explicacions detallades i celebració de benvinguda.
   - **Escape Room Digital: El Pont entre Blocs (`B1_FINAL` - 🏆 +50 XP):**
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
