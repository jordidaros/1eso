# 📋 Llistat de Tasques Pendents (TODO)
**Plataforma Interactiva: Taller de Relacions Digitals Responsables (1r d'ESO)**  
**Centre:** IES Benigasló • **Professors:** Jordi Daròs i Alfonso  
*Darrera actualització: 30 de novembre de 2026 (14:35)*

---

## 🔒 1. Seguretat i Gestió d'Usuaris
- [x] **1.1. Mur d'Accés Obligatori (*Login Gate*):**
  - Pantalla d'inici de sessió neta com a portada obligatòria (pestanyes Alumnat i Professorat).
  - Bloquejada la renderització del Dashboard, rànquings, mecanografia, vitrina i reptes si no s'ha iniciat sessió.
- [x] **1.2. Neteja de dades d'accés de prova:**
  - Eliminats tots els botons ràpids de demo (`btn-quick-teacher`, `btn-login-tester`), contrasenyes visibles i claus mestres de bypass.
  - Afegit botó `🧪 Demo Avançat` al Panell Docent per a simular un alumne virtual avançat (*CiberÀlex (Demo)*, 825 XP, Nivell 4) que MAI es guarda ni apareix als rànquings.
  - Pendent només que `jordi`, `alfonso` i `admin` entren a la pestanya `🔐 Usuaris i Accés` per canviar la seua contrasenya inicial per una de privada (es guarda a Supabase).
- [x] **1.3. Creació i Gestió d'Usuaris:**
  - Alta individual, importació massiva intel·ligent des d'Ítaca/Excel (detecció automàtica de NIA/grup i opció d'usar el NIA com a clau inicial), modal d'edició d'alumne (`✏️` nom, NIA, grup, contrasenya, àlies, monedes o baixa) i gestió de comptes docents a la pestanya `🔐 Usuaris i Accés`.

---

## ☁️ 2. Base de Dades i Sincronització (Supabase)
- [x] **2.1. Esquema complet v2.0 preparat (`supabase_schema.sql`, `supabaseClient.js`, `state.js`):**
  - Dissenyades i integrades 14 taules idempotents + vista resum (`vista_resum_alumnes`): `professors`, `classes`, `grups`, `alumnes` (amb XP Aules/Web/Total, monedes, insígnies, notificacions i estat Escape), `configuracio_aula` (amb `meca_max_level` i `botiga_oberta`), `progres_reptes`, `tasques_entregades`, `insignies_cataleg`, `alumne_insignies`, `punts_moviments`, `monedes_moviments`, `beneficis_cataleg`, `beneficis_adquirits` i `mecanografia_records`.
  - Pendent només executar `supabase_schema.sql` a l'SQL Editor de Supabase (i més avant endurir polítiques RLS amb el Login Gate).

---

## 🎨 3. Tauler de l'Alumnat (UX / Estil Gerard - PIAR)
- [x] **3.1. Botó d'Acció Immediata al Hero (*Zero Fricció*):**
  - Banner destacat superior: `🚀 Començar el Repte de hui: B2_R1 ➔` per a començar a l'aula en 1 sol clic sense buscar.
- [x] **3.2. Selector de Blocs per Pestanyes (*Tabs*) i Detecció Dinàmica:**
  - Organitzar els blocs en pestanyes visuals sense scroll.
  - **Bloc 1 (Identitat Digital)** actiu inicialment amb `B1_R0` (Tour) i `B1_FINAL` (Escape Room) oberts.
  - **Tasca B2_R1 tancada inicialment** fins que el professor decidisca obrir-la des del panell docent.
  - Detecció automàtica del bloc actiu segons els reptes desbloquejats.
- [x] **3.3. Indicador de Nivell a la Barra de Navegació i Perfil:**
  - Mostrar la insígnia/emblema del nivell màxim assolit al costat del nom i l'avatar (ex: `PixelMarc [Usuari]`).
  - Subtext amb barra de progrés: `[████████░░░░░░] 450 / 600 XP • Falten 150 punts per a ser Explorador de carpetes`.
- [ ] **3.4. Panell de Tasques Pendents de l'Alumnat:**
  - Vista o pestanya clara on cada alumne puga comprovar ràpidament el seu estat personal: quines tasques té lliurades i superades, i quines té pendents de completar (lliuraments de Word a Aules, qüestionaris web o activitats per fer).

---

## 🎮 4. Gamificació: Punts, 12 Nivells i Insígnies
- [x] **4.1. Calibració de Punts per Repte i Activitats Oficials:**
  - Targeta del tauler dinàmica: visualització directa del total de punts en joc (`🏆 +75 XP`, `+125 XP`, `+325 XP`).
  - Desglòs pedagògic dins del repte: punts d'Aules (Word/projecte: +50, +100 o +300 XP segons la tasca) + 25 punts addicionals automàtics a la plataforma pel qüestionari de resum.
  - Sincronització exacta dels punts segons la nova distribució: Bloc 1 (600 XP), Bloc 2 (525 XP), Bloc 3 (500 XP: 4x100 Aules + 4x25 Web), Bloc 4 (450 XP: 100+300 Aules + 2x25 Web), Bloc 5 (400 XP: 300 Aules + 4x25 Web) = 2.475 XP bàsics.
  - Gimnàs de Mecanografia ampliat a 500 XP (10 primers nivells a 25 XP + 5 últims a 50 XP).
  - Unificació en un sol fitxer mestre `SISTEMA_PUNTS_I_NIVELLS.xlsx` amb les 4 pestanyes sincronitzades.
- [x] **4.2. Escala adaptable de 12 Nivells (Calibrada a 3.300+ XP):**
  - Nivells 1 a 4 blindats per respectar l'estat actual (N1: 0, N2: 100, N3: 300, N4: 600).
  - Nivells 5 a 12 progressius (N5: 900, N6: 1200, N7: 1550, N8: 1900, N9: 2250, N10: 2600, N11: 2950, N12: 3300+).
- [x] **4.3. Codi de Colors de les Insígnies (Sense Doble Marc):**
  - 🥇 **Daurat:** Únicament per a les insígnies **PRO** de superació de Bloc.
  - 🟢 **Verd:** Insígnies de **Bloc Superat**.
  - 🔵 **Blau / Cian:** Activitats i reptes curriculars (B1_A1..A12, B2_R1..R7, etc.).
  - 🟣 **Morat:** Insígnies especials (Mentor, Velocista, Debugger...).
  - 🏆 **Podi (Or/Plata/Bronze):** Kahoots (1r, 2n i 3r lloc).
  - 🔴 **Roig:** Insígnies d'atenció / negatives (El Troll, Mòbilmaníac, etc.).
- [ ] **4.4. Disseny específic dels Emblemes de Nivell:**
  - Dissenyar els nivells amb forma d'emblema de rang/gemma/ales perquè es distingisquen a primer colp d'ull dels escuts d'activitat.
- [x] **4.5. Vitrina d'Insígnies al Perfil de l'Alumne:**
  - Àlbum visual interactiu on l'alumnat pot veure totes les medalles que ha aconseguit (amb resplendor de categoria) i les pendents (cadenat i escala de grisos).
  - Càlcul precís de la col·lecció: exclusivament sobre fites positives (60 medalles col·leccionables).
  - Filtres dinàmics per categories: Totes, Meues, Nivells (1-12), Blocs i PRO, Reptes Curriculars, Especials i Podi Kahoot.
  - Modal interactiu de detall per a cada insígnia (nom, categoria, imatge ampliada, punts XP i criteris d'assoliment).
  - Correcció i visualització nítida dels punts XP requerits per als 12 Nivells de Rang (sense valors undefined).
- [x] **4.6. Insígnia destacada (Pública):**
  - Sistema perquè l'alumnat puga triar amb un sol clic quina insígnia de la seua col·lecció vol destacar (`⭐ Destacar`).
  - Visibilitat pública per a tota la classe: al Rànquing general, a la barra de navegació (Navbar) i a la taula docent.
- [x] **4.7. Secció de Convivència Digital i Registre d'Incidències:**
  - Tractament separat i independent de les 5 insígnies de penalització (`EN_01` a `EN_05`), que no es barregen amb els trofeus col·leccionables.
  - Targeta d'«Expedient Impecable» (0 incidències) si l'alumne no en té cap.
  - Guia desplegable amb el reglament oficial de les penalitzacions a l'aula informàtica.
- [x] **4.8. Notificació de Novetats i Celebració en el Login de l'Alumne:**
  - En iniciar sessió l'alumnat (amb NIA, accés directe o càrrega d'equip), el sistema comprova si des de l'última connexió ha rebut noves insígnies atorgades pel professor o ha pujat de nivell.
  - Pop-up de celebració interactiu amb so arpegiat (`sound.playBadge()`), targeta destacada de pujada de rang (amb emblema, nivell i XP) i llistat detallat de medalles i mèrits guanyats (+XP).
  - Marcador de notificacions guardat a Supabase i `localStorage` per a no repetir l'avís un cop acceptat.
- [ ] **4.9. Integració de les descripcions oficials d'Aules per a cada insígnia:**
  - Carregar la redacció exacta d'Aules dels criteris d'entrega i com s'aconsegueix cadascuna.
- [x] **4.10. Desbloqueig Progressiu dels Nivells de Mecanografia:**
  - Control de desbloqueig des del Panell Docent en blocs de 5 en 5 (1 a 5, 1 a 10, 1 a 15) o pas a pas.
  - Bloqueig actiu al Gimnàs amb avís pedagògic i cadenats en els nivells no autoritzats.
- [ ] **4.11. Sistema de Privilegis Digitals / Bescanvi de Punts (Futur):**
  - Permetre que l'alumnat puga utilitzar punts per a sol·licitar privilegis a l'aula (sol·licitar un dia de Kahoot, jugar a jocs digitals educatius, triar lloc a l'aula, etc.).
  - Dissenyar un sistema de monedes o saldo bescanviable (*Coins / Tokens*) que s'acumule en paral·lel als punts d'experiència (*XP*), garantint que al consumir un privilegi mai es resten els punts d'XP ni es baixe de nivell ni de rang.

---

## 👨‍🏫 5. Panell de Gestió Docent (Admin)
- [x] **5.1. Taula de qualificacions amb 3 columnes de punts:**
  - Columna 1: **Punts Aules (Bloc 1)** amb edició inline directa sobre la mateixa casella.
  - Columna 2: **Punts Plataforma (Web)** calculats automàticament.
  - Columna 3: **Total Acumulat (XP)** amb emblema i càlcul automàtic del Nivell (N1 a N12).
  - Targetes de resum superior (total alumnes, sumatoris de punts i mitjana XP) i cerca ràpida per Nom, NIA o Àlies.
  - Exportació a CSV ampliada amb les 3 columnes, rang de nivell i nota sobre 10.
- [x] **5.2. Eina d'importació / edició de punts d'Aules:**
  - Edició ràpida interactiva a la taula (canvi i desament automàtic en prémer Enter o eixir de la casella).
  - Modal d'importació massiva per a enganxar des d'Excel o Aules (`NIA, Punts` o `Nom, Punts`).
- [x] **5.3. Eina d'assignació d'insígnies manuals:**
  - Botó `🏅 Mèrits` a cada fila d'alumne per a obrir el gestor interactiu d'insígnies.
  - Atorgament i retirada d'insígnies especials de mèrit (+XP: *Mentor*, *Podi Kahoot*, *Velocista*, etc.) i d'incidències de convivència (-XP: *Absent*, *El Troll*, *Mòbilmaníac*, etc.).
  - Suma i resta automàtica d'XP amb recàlcul immediat del nivell de l'alumne i sincronització.
- [x] **5.4. Mode «Previsualitzar com a alumne»:**
  - Selector superior al panell docent per a simular la plataforma com a qualsevol alumne de les classes del professor (BCE, FG o AD).
  - Botó d'accés ràpid `👁️ Simular` en cada fila d'alumne.
  - Bloqueig i desbloqueig real de continguts segons la configuració vigent de la classe de l'alumne simulat.
  - Banner superior fix d'avís de previsualització amb botó d'eixida immediata per a tornar al panell docent en 1 clic.
- [x] **5.5. Eina d'assignació d'insígnies amb checklist interactiva d'alumnat:**
  - Botó `🏅 Insígnia en Bloc` a la barra d'eines de la taula docent.
  - Modal interactiu amb catàleg complet d'insígnies (Especials/Kahoot, Blocs, Activitats, Convivència).
  - Filtre dinàmic per classe (`1r ESO BCE`, `1r ESO FG`, etc.) o per grup (`1r ESO B`, etc.).
  - Llistat d'alumnes amb caselles de selecció individual (tots marcats per defecte per a facilitar l'atorgament massiu excloent absents amb 1 sol clic).
  - Botons ràpids de selecció `☑️ Tots` i `◻️ Cap`, comptador dinàmic en temps real i indicador visual `Ja la té` si l'alumne ja la posseeix.
  - Càlcul automàtic de punts XP amb protecció contra duplicats, desament immediat i sincronització.
- [x] **5.6. Optimització de la taula (sense scroll horitzontal) i navegació docent fluida:**
  - Eliminació de la columna `Nota (10)` i integració subtil del `NIA` davall del Nom Real de l'alumne (`Nom Real \n NIA: 10821001`), eliminant completament l'scroll horitzontal a qualsevol pantalla d'aula estàndard.
  - Paddings compactats a les cel·les (`px-2.5 py-2.5`) i estils nítids per a mantenir tota la informació visible d'un sol cop d'ull.
  - Botó `👨‍🏫 Panell Docent` a la barra superior de navegació central per al professorat.
  - Perfil de professor amb botó directe `🎛️ Panell` i avatar/nom clicable per a tornar al panell docent en qualsevol moment sense haver de tancar la sessió ni desloguejar-se.
  - Ajust del botó d'eixida del panell docent (`← Tornar a la Vista d'Alumne`) per a navegar a la missió/reptes sense perdre la sessió docent.
- [ ] **5.7. Migració de Punts i Insígnies actuals d'Aules:**
  - Bolcar o registrar manualment a la plataforma les qualificacions i insígnies del Bloc 1 i tasques inicials que l'alumnat ja té assolides a Aules, per a sincronitzar el seu progrés real.

---

## 📚 6. Continguts Pedagògics
- [x] **6.0. Tour Virtual i Escape Room de Consolidació del Bloc 1 (Primer Contacte a l'Aula):**
  - **Tour Virtual (`B1_R0` - 🏆 +25 XP):** Recorregut guiat en 5 passos (Navbar/Perfil/Rangs, Tauler/Hero, Vitrina/⭐ Destacar, Rànquing cooperatiu i Mecanografia) + test de comprovació de 3 preguntes.
  - **Escape Room Digital (`B1_FINAL` - 🏆 +50 XP):** 4 fases desbloquejables seqüencialment:
    - *Fase 1:* Sopa de lletres interactiva (10x10) amb les 6 definicions oficials de la Conselleria (*Netiqueta*, *Avatar*, *OneDrive*, *Outlook*, *Aules*, *Àlies*).
    - *Fase 2:* Mestre de OneDrive i Word (Arbre de carpetes interactiu, menú *Inserir* vs *Inici*, dreceres de teclat *Ctrl+C/V/Z/X* i bones pràctiques).
    - *Fase 3:* El Gran Classificador (8 elements HW vs SW i 8 elements SSOO vs Apps).
    - *Fase 4:* Test de Mestria de 10 preguntes oficials amb avaluació sobre 10 i desament automàtic.
  - **Hero dinàmic intel·ligent:** El botó superior guia l'alumne autònomament (Tour ➔ Escape Room ➔ Repte 1 del Bloc 2).
  - Sincronització dual completa a fitxers modulars i a `bundle.js`.
- [ ] **6.1. Repte 2 del Bloc 2 (Maquinari / Hardware):**
  - Desenvolupar seguint l'estructura d'èxit del Repte 1 (diagnòstic inicial + passos guiats de Word amb caselles de verificació + targetes de conceptes + avaluació oficial sobre 10 a 1 sol intent).
- [ ] **6.2. Creació de les insígnies restants:**
  - Dissenyar les insígnies dels Blocs 4 i 5 (`B4_P1`, `B4_P2`, `B5 - Code.org`) seguint el mateix estil visual.
- [ ] **6.3. Omplir els Continguts Interactius del Bloc 1 (Identitat Digital):**
  - Desenvolupar les 12 activitats interactives a la web corresponents a les tasques d'Aules del Bloc 1 de cara al curs que ve, per tal que tinguen el mateix format que el Bloc 2.

---

## 📱 7. Eines i Productivitat Docent
- [x] **7.1. Configuració i Guia del Remote Controller d'Antigravity:**
  - Explicat el procediment complet: activar *Enable Remote Control* a Ajustos (`Ctrl + ,` > *Application*) i instal·lar el panell `antigravity.google.com` al mòbil com a Web App per a rebre notificacions push en temps real.

---

## 🗣️ 8. Criteris Lingüístics i Vocabulari Valencià
- [x] **8.1. Adaptació al Valencià d'Ús Habitual d'Aula:**
  - Substituït **«lliurar»** per **«entregar»** (i derivats), **«cercar»** per **«buscar»** (i derivats), i unificades formes valencianes (*guardar*, *este/esta*, *mantindre/tindre*, *apegar*, *polsar*, *aprén*, *dona*, *dos*, *xicotet*, *mida*, *eres*) a tots els fitxers modulars i a `bundle.js`.
