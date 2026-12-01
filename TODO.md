# 📋 Llistat de Tasques Pendents (TODO)
**Plataforma Interactiva: Taller de Relacions Digitals Responsables (1r d'ESO)**  
**Centre:** IES Benigasló • **Professors:** Jordi Daròs i Alfonso  
*Darrera actualització: 1 de desembre de 2026 (01:20)*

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
- [x] **2.2. Sincronització de Qualificacions i Insígnies Reals del Bloc 1:**
  - Importades les notes i atorgades les insígnies oficials a Supabase per als grups **BCE** (16 alumnes) i **FG** (17 alumnes). 589 registres d'insígnies actius.
  - Emblemes de rang de nivell (`N1` a `N4`) desbloquejats automàticament en funció dels punts XP.
  - Pendent: importar dades del grup **AD** (Alfonso) quan estiguen disponibles.

---

## 🎨 3. Tauler de l'Alumnat (UX / Estil Gerard - PIAR)
- [x] **3.1. Botó d'Acció Immediata al Hero (*Zero Fricció*):**
  - Banner destacat superior adaptatiu: proposa el repte actiu de hui o avisa clarament si els reptes estan pausats pel docent.
- [x] **3.2. Selector de Blocs per Pestanyes (*Tabs*) i Detecció Dinàmica:**
  - Organitzar els blocs en pestanyes visuals sense scroll.
  - **Bloc 1 (Identitat Digital)** actiu inicialment per defecte.
  - Detecció automàtica del bloc actiu segons els reptes desbloquejats.
- [x] **3.3. Indicador de Nivell a la Barra de Navegació i Perfil:**
  - Mostrar la insígnia/emblema del nivell màxim assolit al costat del nom i l'avatar (ex: `PixelMarc [Usuari]`).
  - Subtext amb barra de progrés: `[████████░░░░░░] 450 / 600 XP • Falten 150 punts per a ser Explorador de carpetes`.
- [x] **3.4. Panell de Seguiment de les 28 Tasques Curriculars de l'Alumnat (Estil Moodle / Aules):**
  - Barra interactiva de 28 caselles directament al tauler principal amb tres estats visuals: verd (superada amb insígnia), roig (tasca ja finalitzada a Aules sense superació) i blau/gris (pendent/futura).

---

## 🎮 4. Gamificació: Punts, 12 Nivells i Insígnies
- [x] **4.1. Calibració de Punts per Repte i Activitats Oficials:**
  - Targeta del tauler dinàmica: visualització directa del total de punts en joc (`🏆 +75 XP`, `+125 XP`, `+325 XP`).
  - Desglòs pedagògic dins del repte: punts d'Aules + 25 punts addicionals automàtics a la plataforma pel qüestionari de resum.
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
- [x] **4.4. Disseny específic dels Emblemes de Nivell:**
  - Emblemes de rang N1-N12 amb fons indi, etiqueta daurada i visualització nítida d'XP requerit.
- [x] **4.5. Vitrina d'Insígnies al Perfil de l'Alumne:**
  - Àlbum visual interactiu on l'alumnat pot veure totes les medalles aconseguides i pendents.
  - Filtres dinàmics per categories: Totes, Meues, Nivells (1-12), Blocs i PRO, Reptes Curriculars, Especials i Podi Kahoot.
- [x] **4.6. Insígnia destacada (Pública):**
  - Selecció d'insígnia pública (`⭐ Destacar`) visible al Rànquing general, Navbar i Taula docent.
- [x] **4.7. Secció de Convivència Digital i Registre d'Incidències:**
  - Tractament separat de les 5 insígnies de penalització amb targeta d'Expedient Impecable.
- [x] **4.8. Notificació de Novetats i Celebració en el Login de l'Alumne:**
  - Finestra de celebració en iniciar sessió amb ressaltat daurat de CiberCoins guanyades, botó directe a la Tenda i llistat de noves insígnies.
- [ ] **4.9. Integració de les descripcions oficials d'Aules per a cada insígnia:**
  - Carregar la redacció exacta d'Aules dels criteris d'entrega de les activitats pendents.
- [x] **4.10. Desbloqueig Progressiu dels Nivells de Mecanografia:**
  - Control des del Panell Docent en blocs de 5 en 5 o pas a pas (+1 / -1) amb bloqueig actiu al Gimnàs.
- [x] **4.11. Sistema de Privilegis Digitals i Tenda de Recompenses (CiberCoins 🪙):**
  - Catàleg de privilegis cooperatius d'aula bescanviables per monedes digitals sense restar XP ni baixar de nivell.

---

## 👨‍🏫 5. Panell de Gestió Docent (Admin)
- [x] **5.1. Taula de qualificacions amb 3 columnes de punts:**
  - Punts Insígnies, Punts Plataforma Web i Total Acumulat XP amb nivell automàtic.
- [x] **5.2. Eina d'importació / edició de punts d'Aules:**
  - Edició interactiva inline i modal d'importació massiva per copiar i apegar des d'Excel.
- [x] **5.3. Eina d'assignació d'insígnies manuals:**
  - Modal per alumne per a atorgar/retirar insígnies de mèrit i incidències de convivència.
- [x] **5.4. Mode «Previsualitzar com a alumne»:**
  - Simulació d'alumnes reals de BCE, FG o virtual amb comprovació fidel de bloquejos d'aula.
- [x] **5.5. Eina d'assignació d'insígnies amb checklist interactiva d'alumnat:**
  - Concessió en bloc amb filtres per classe/grup i caselles de verificació per excloure absents.
- [x] **5.6. Control d'Aula per Classe i Totes les Classes alhora:**
  - Interruptors individuals per a obrir/tancar reptes per classe o conjuntament amb el botó `👥 Totes les meues classes`.
- [ ] **5.7. Migració del grup AD (Alfonso):**
  - Bolcar l'alumnat i les notes del grup AD quan el docent les facilite.

---

## 📚 6. Continguts Pedagògics
- [x] **6.0. Tour Virtual i Escape Room de Consolidació del Bloc 1:**
  - **Tour Virtual (`B1_R0` - 🏆 +25 XP):** 6 estacions amb captures, mini-activitat d'emparellar la Navbar i qüestionari de 5 preguntes.
  - **Escape Room Digital (`B1_FINAL` - 🏆 +50 XP):** 4 fases interactives depurades:
    - *Fase 1:* Sopa de lletres interactiva (10x10) amb definicions oficials.
    - *Fase 2:* OneDrive i Word (arbre de carpetes, dreceres de teclat i format).
    - *Fase 3:* El Gran Classificador (HW vs SW, SSOO vs Apps i nova estació de Perifèrics d'Entrada/Eixida/Mixtes).
    - *Fase 4:* Test de Mestria de 10 preguntes amb respostes heterogènies i equilibrades.
- [ ] **6.1. Repte 2 del Bloc 2 (Maquinari / Hardware):**
  - Desenvolupar seguint l'estructura d'èxit del Repte 1 (diagnòstic inicial + passos guiats de Word + targetes de conceptes + avaluació oficial sobre 10).
- [ ] **6.2. Creació de les insígnies restants:**
  - Dissenyar les insígnies pendents dels Blocs 4 i 5 seguint l'estil trofeu.
- [ ] **6.3. Omplir els Continguts Interactius del Bloc 1 (Identitat Digital):**
  - Desenvolupar les 12 activitats interactives a la web de cara al curs següent.

---

## 📱 7. Eines i Productivitat Docent
- [x] **7.1. Configuració i Guia del Remote Controller d'Antigravity:**
  - Supervisió de sessions i notificacions push mòbils via Web App `antigravity.google.com`.

---

## 🗣️ 8. Criteris Lingüístics i Vocabulari Valencià
- [x] **8.1. Adaptació al Valencià d'Ús Habitual d'Aula:**
  - Substituït **«lliurar»** per **«entregar»** (i derivats), **«cercar»** per **«buscar»** (i derivats), i formes valencianes unificades.

---

## 📚 6. Continguts Pedagògics
- [x] **6.0. Tour Virtual i Escape Room de Consolidació del Bloc 1 (Primer Contacte a l'Aula):**
  - **Tour Virtual (`B1_R0` - 🏆 +25 XP):** Recorregut guiat en 6 estacions (Navbar/Perfil/Rangs amb mini-activitat interactiva, Tauler/Hero, Vitrina/⭐ Destacar, Rànquing cooperatiu, Mecanografia i Monedes Digitals) + qüestionari de 5 preguntes.
  - **Escape Room Digital (`B1_FINAL` - 🏆 +50 XP):** 4 fases interactives depurades:
    - *Fase 1:* Sopa de lletres interactiva (10x10) amb les 6 definicions oficials de la Conselleria (*Netiqueta*, *Avatar*, *OneDrive*, *Outlook*, *Aules*, *Àlies*).
    - *Fase 2:* Mestre de OneDrive i Word (Arbre de carpetes interactiu, menú *Inserir* vs *Inici*, dreceres de teclat *Ctrl+C/V/Z/X* i bones pràctiques).
    - *Fase 3:* El Gran Classificador (HW vs SW, SSOO vs Apps i nova estació interactiva de Perifèrics d'Entrada/Eixida/Mixtes amb posicions inicials aleatòries).
    - *Fase 4:* Test de Mestria de 10 preguntes oficials amb repartiment heterogeni d'opcions correctes i desament automàtic.
  - **Control d'accés estricte:** Desbloqueig fidel a l'estat d'aula de cada classe (amb avís pedagògic al Tauler si està tancat i escut de seguretat a `repteEngine`).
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
