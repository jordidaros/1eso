# 📋 Llistat de Tasques Pendents (TODO)
**Plataforma Interactiva: Taller de Relacions Digitals Responsables (1r d'ESO)**  
**Centre:** IES Benigasló • **Professors:** Jordi Daròs i Alfonso  
*Darrera actualització: 28 de novembre de 2026*

---

## 🔒 1. Seguretat i Accés d'Usuaris
- [ ] **1.1. Mur d'Accés Obligatori (*Login Gate*):**
  - Pantalla d'inici de sessió neta com a portada obligatòria.
  - Bloquejar la renderització del Dashboard, rànquings, mecanografia i reptes si no s'ha iniciat sessió amb NIA o credencials docents.
- [ ] **1.2. Neteja de dades d'accés de prova:**
  - Eliminar tots els botons ràpids de demo del modal docent (`btn-quick-teacher`).
  - Eliminar texts i usuaris demo visibles (`jordi`, `alfonso`, contrasenyes visibles `ies2026`).
  - Configurar contrasenyes reals i privades per a `jordi`, `alfonso` i `admin`.

---

## ☁️ 2. Base de Dades i Sincronització (Supabase)
- [ ] **2.1. Revisió de l'esquema en producció:**
  - Comprovar que les 6 taules (`classes`, `grups`, `alumnes`, `configuracio_aula`, `progres_reptes`, `mecanografia_records`) estan sincronitzades.
  - Assegurar que la columna `punts_aules` està creada a la taula `alumnes`.
  - Revisar polítiques de seguretat RLS per a evitar edicions no autoritzades des del client.

---

## 🎨 3. Tauler de l'Alumnat (UX / Estil Gerard - PIAR)
- [x] **3.1. Botó d'Acció Immediata al Hero (*Zero Fricció*):**
  - Banner destacat superior: `🚀 Començar el Repte de hui: B2_R1 ➔` per a començar a l'aula en 1 sol clic sense buscar.
- [x] **3.2. Selector de Blocs per Pestanyes (*Tabs*):**
  - Organitzar els blocs en pestanyes visuals.
  - **Bloc 2 (Dispositius Digitals)** obert per defecte, evitant scroll innecessari cap avall.
  - Bloc 1 accessible a l'històric per a repàs sense ocupar espai vertical.
- [x] **3.3. Indicador de Nivell a la Barra de Navegació i Perfil:**
  - Mostrar la insígnia/emblema del nivell màxim assolit al costat del nom i l'avatar (ex: `PixelMarc [Usuari]`).
  - Subtext amb barra de progrés: `[████████░░░░░░] 450 / 600 XP • Falten 150 punts per a ser Explorador de carpetes`.

---

## 🎮 4. Gamificació: Punts, 12 Nivells i Insígnies
- [x] **4.1. Calibració de Punts per Repte:**
  - Targeta del tauler: visualització directa del total de punts en joc (`🏆 +75 XP`).
  - Desglòs pedagògic dins del repte: 50 punts per l'entrega del document en Word (corregit manualment a Aules) + 25 punts addicionals automàtics a la plataforma pel qüestionari de resum.
- [x] **4.2. Escala adaptable de 12 Nivells (Ajustada a 2.500 XP realistes):**
  - Nivells 1 a 4 blindats (N1: Apagat, N2: Encés, N3: Usuari, N4: Explorador de carpetes).
  - Nivells 5 a 12 configurats al fitxer `js/data/gamificacio.js` (permetent modificar llindars i noms fàcilment).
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
- [ ] **4.8. Integració de les descripcions oficials d'Aules per a cada insígnia:**
  - Carregar la redacció exacta d'Aules dels criteris d'entrega i com s'aconsegueix cadascuna.

---

## 👨‍🏫 5. Panell de Gestió Docent (Admin)
- [ ] **5.1. Taula de qualificacions amb 3 columnes de punts:**
  - Columna 1: **Punts Aules (Bloc 1)**.
  - Columna 2: **Punts Plataforma (Web)**.
  - Columna 3: **Total Acumulat (XP)** amb el càlcul automàtic del Nivell.
- [ ] **5.2. Eina d'importació / edició de punts d'Aules:**
  - Formulari o botó per a actualitzar els punts d'Aules dels alumnes o importar-los des d'Excel/CSV.
- [ ] **5.3. Eina d'assignació d'insígnies manuals:**
  - Selector ràpid per a atorgar insígnies especials (*Mentor*, *Kahoot*, etc.) o d'atenció (*Mòbilmaníac*), amb suma/resta automàtica de punts.
- [ ] **5.4. Mode «Previsualitzar com a alumne»:**
  - Selector per a simular la vista d'un alumne de BCE, FG o AD amb els seus reptes oberts/tancats en temps real.

---

## 📚 6. Continguts Pedagògics
- [ ] **6.1. Repte 2 del Bloc 2 (Maquinari / Hardware):**
  - Desenvolupar seguint l'estructura d'èxit del Repte 1 (diagnòstic inicial + passos guiats de Word amb caselles de verificació + targetes de conceptes + avaluació oficial sobre 10 a 1 sol intent).
- [ ] **6.2. Creació de les insígnies restants:**
  - Dissenyar les insígnies dels Blocs 4 i 5 (`B4_P1`, `B4_P2`, `B5 - Code.org`) seguint el mateix estil visual.
