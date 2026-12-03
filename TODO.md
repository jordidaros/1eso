# 📋 Llistat de Tasques Pendents (TODO)
**Plataforma Interactiva: Taller de Relacions Digitals Responsables (1r d'ESO)**  
**Centre:** IES Benigasló • **Professors:** Jordi Daròs i Alfonso  
*Darrera actualització: 3 de desembre de 2026 (23:05)*

---

## 🎯 Resum Ràpid de Pendents (35 completades • 7 pendents)

### 🔥 Prioritari per a deixar la web al 100%
- [ ] **`6.2` Homogeneïtzació completa al 100% de les 80 insígnies en estil 3D fosc-neó (`54/80` en 3D • `26` en SVG fosc-neó provisional • `0` escuts retro pixelats! • `33` imatges 3D pendents incloent simplificació d'`ESP_01`–`06` i `MEC_04`):**
  - **✅ Ja en 3D definitiu (47 + 7 a simplificar = 54):** 12/12 Nivells (`N1`–`N12`), 3/3 Podi Kahoot (`KHT_01`–`KHT_03`), 8/8 Negatives (`EN_01`–`EN_08`), Trofeu Platí (`TROFEU_PLATI`), **5/5 Mecanografia** (`MEC_01`–`MEC_05`, amb `MEC_04` *Precisió Quirúrgica* anotada per a simplificar com l'hexàgon net de `MEC_05`), **19 Activitats en escut blau/cian net** (**14/14 Bloc 1 al 100%**: `B1_R0`, `B1_A1`–`B1_A12`, `B1_FINAL`; `B2_R1`–`B2_R2`; `B4_P1`, `B4_P2`, `B5_P1`) i 6 Especials (`ESP_01`–`ESP_06`, previstes per a regenerar simplificades sense ales ni jerarquia).
  - **✅ Substitució provisional completada (`0` escuts retro pixelats):** Generats **19 SVG vectorials fosc-neó** (`B2_R3`–`B2_R7`, `B3_P1`–`B3_P4` en escut blau/cian; `B1_OK`–`B5_OK` en **medalló rodó** verd esmeralda; `B1_PRO`–`B5_PRO` en **medalló rodó** or reial amb anell tecnològic i estrella) que se sumen als 7 SVG d'`ESP_07`–`ESP_13`. Retirats els 19 fitxers retro antics.
  - **🗓️ Calendari estimat de generació 3D (reinici de quota setmanal: dimarts `8 des. 2026 · 14:05 h`, 33 imatges totals en 4 tandes cada ~5 h):**
    - [ ] **Tanda 3B — Dimarts 8 des. · `14:10 h` (9 imatges):** `B2_R3`–`B2_R7` (5) + `B3_P1`–`B3_P4` (4) → tanca el **100% de les 28 Activitats Curriculars en 3D** (`63/80`).
    - [ ] **Tanda 4 — Dimarts 8 des. · `~19:15 h` (10 imatges):** `B1_OK`–`B5_OK` (5 **medallons rodons** verd esmeralda) + `B1_PRO`–`B5_PRO` (5 **medallons rodons** or reial sense llorer) → tanca el **100% de Blocs i PRO en 3D** (`73/80`).
    - [ ] **Tanda 5A — Dimecres 9 des. · matí *(o dim. 8 `~00:20 h`)* (7 imatges):** `ESP_07`–`ESP_13` en nou estil morat net (sense ales ni escalada) → **80/80 en 3D**!
    - [ ] **Tanda 5B — Dimecres 9 des. · vesprada *(+5 h)* (7 imatges):** Regeneració simplificada d'`ESP_01`–`ESP_06` (6, mateix estil morat net sense ales ni jerarquia) + **`MEC_04` (*Precisió Quirúrgica*)** simplificada en hexàgon net ambre/taronja (mateix marc que `MEC_05`, diana neta sobre tecla, sense punxes ni sobrecàrrega) → **80/80 100% homogeneïtzades**!
- [ ] **`1.5` Reinici net de l'historial de GitHub (1 únic commit `v1.0`):** Una vegada completades les 80/80 insígnies 3D, reiniciar la branca `main` amb 1 sol commit net (sense fitxers interns ni commits antics amb dades d'alumnat) per començar des de la web 100% acabada.

### 📦 No Prioritari de Moment (Pròximes Fases / Futur)
- [ ] **`5.7` Grup AD (Alfonso) i canvi de contrasenya d'`alfonso`** *(quan el docent facilite el llistat i notes)*.
- [ ] **`6.1` Continguts del Bloc 2 (`B2_R2` a `B2_R7`) i Blocs 3, 4 i 5** *(es desenvoluparan a mesura que avance el curs)*.
- [ ] **`6.4` Continguts interactius del Bloc 1 (incloent l'opcional *Joc de Programació*)** *(de cara al curs que ve)*.
- [ ] **`6.6` Buscar i afegir noves activitats opcionals per als pròxims blocs (B2–B5)** *(per anar ampliant la barra d'Activitats Opcionals)*.
- [ ] **`6.7` Ampliació del Gimnàs Digital (6 propostes d'entrenament autocorregible per a valorar):** Dreceres de teclat, Detector de Phishing (*CiberEscut*), Precisió de ratolí/extensions, Laboratori de Bits/Bytes/Binari, Vocabulari TIC Exprés i **Sopes de Lletres / Mots Encreuats progressius només amb definicions** (estil Fase 1 de l'Escape Room).

---

## 🔒 1. Seguretat i Gestió d'Usuaris
- [x] **1.1. Mur d'Accés Obligatori (*Login Gate*):**
  - Pantalla d'inici de sessió neta com a portada obligatòria (pestanyes Alumnat i Professorat).
  - Bloquejada la renderització del Dashboard, rànquings, mecanografia, vitrina i reptes si no s'ha iniciat sessió.
- [x] **1.2. Neteja de dades d'accés de prova:**
  - Eliminats tots els botons ràpids de demo (`btn-quick-teacher`, `btn-login-tester`), contrasenyes visibles i claus mestres de bypass.
  - Afegit botó `🧪 Demo Avançat` al Panell Docent per a simular un alumne virtual avançat (*CiberÀlex (Demo)*, 825 XP, Nivell 4) que MAI es guarda ni apareix als rànquings.
  - Contrasenyes de `jordi` i `admin` ja canviades a Supabase; pendent només que `alfonso` canvie la seua des de `🔐 Usuaris i Accés`.
- [x] **1.3. Creació i Gestió d'Usuaris:**
  - Alta individual, importació massiva intel·ligent des d'Ítaca/Excel (detecció automàtica de NIA/grup i opció d'usar el NIA com a clau inicial), modal d'edició d'alumne (`✏️` nom, NIA, grup, contrasenya, àlies, monedes o baixa) i gestió de comptes docents a la pestanya `🔐 Usuaris i Accés`.

- [x] **1.4. Enduriment RGPD, Neteja de GitHub i RLS + RPCs a Supabase (`v2.1`):**
  - Eliminades totes les dades reals d'alumnat i contrasenyes per defecte de `defaultStudents.js`, `bundle.js` i `README.md`, i creat `.gitignore` per a `scratch/`, `Continguts/` i `*.xlsx`.
  - Separades les columnes `convivencia` i `titol_vip` a `alumnes` (alliberant `escape_estat` exclusivament per a l'Escape Room).
  - Preparat `supabase_security_migration.sql` amb RLS tancat sobre `professors`, `alumnes` i `vista_resum_alumnes`, login i sessions per RPC `SECURITY DEFINER`, rànquing públic sense dades personals i neteja de `localStorage` en tancar sessió.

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
- [x] **3.5. Segona Barra de Progrés per a Activitats Opcionals i Gimnàs (Alumnat i Panell Docent):**
  - Integrada tant al Tauler unificat de l'alumne (`dashboard.js`, una barra just baix de l'altra amb un únic quadre de detall i capçalera unificada) com a la Matriu docent (`📋 Tasques` a `admin.js`): **`B1 - Joc de Programació`** (vinculada a `ESP_07`, verd `✓` si superada o **gris neutre sòlid `slate-600` sense creu** si passada, configurable a `⚙️ Tasques Passades`) + els **5 Blocs del Gimnàs** (`Meca B1`–`Meca B5`) com a **barres de progrés taronges** (`slate-800` amb vora taronja + farciment `#f97316`, verd `✓` en completar `5/5`), amb comptadors separats (`opt.` / `gym`) i Tour Virtual (`B1_R0`) actualitzat.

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
- [x] **4.4. Disseny específic dels Emblemes de Nivell (N1 a N12 — 100% definitius):**
  - Redissenyats tots 12 emblemes de rang en estil gaming 3D metàl·lic amb resplendor neó sobre fons fosc (`#0b1120`), forma pròpia evolutiva (hexàgon -> galons -> ales -> corona) i sense text ni XP dins (tots 12 en JPG 512x512 optimitzat).
- [x] **4.5. Vitrina d'Insígnies al Perfil de l'Alumne:**
  - Àlbum visual interactiu on l'alumnat pot veure totes les medalles aconseguides i pendents.
  - Filtres dinàmics per categories: Totes, Meues, Nivells (1-12), Blocs i PRO, Reptes Curriculars, Especials i Podi Kahoot.
- [x] **4.6. Insígnia destacada (Pública):**
  - Selecció d'insígnia pública (`⭐ Destacar`) visible al Rànquing general, Navbar i Taula docent.
- [x] **4.7. Secció de Convivència Digital i Sistema de 8 Insígnies d'Atenció:**
  - 4 **Progressives (5 avisos)**: *El Pesat* (`-10 XP`/avís), *Fora de Joc* (`-10 XP`/avís), *Trencacables* (`-10 XP`/avís) i *Mòbilmaníac* (`-20 XP`/avís). En arribar a `5/5`, atorga la insígnia i la bloqueja com a destacada **14 dies**.
  - 4 **Directes**: *Absent*, *Escapista* i *El Fotocòpia* (`-50 XP`, bloqueig destacada **7 dies**) i *El Troll* (`-100 XP`, bloqueig destacada **tot el curs**).
  - Reglament complet visible per defecte al peu de la Vitrina + Estació 7 al Tour Virtual + botons `+1/-1` i `🔓 Desbloquejar destacada` al panell docent.
- [x] **4.8. Notificació de Novetats i Celebració en el Login de l'Alumne:**
  - Finestra de celebració en iniciar sessió amb ressaltat daurat de CiberCoins guanyades, botó directe a la Tenda i llistat de noves insígnies.
- [x] **4.9. Unificació de noms i descripcions oficials de totes les insígnies (Blocs 1 a 5):**
  - Unificats els noms de rol i descripcions netes (una sola descripció clara per insígnia) per a Bloc 2 (`B2 - Estructurador Digital`, `Tècnic de Hardware`, `Especialista en Software`, `Enginyer de Xarxes`, `Ciutadà Digital`, `Expert en Bytes`, `Visionari Digital`), Bloc 3 (`B3 - Rastrejador Web`, `Detectiu Disney`, `Historiador Digital`, `Valler Expert`), Bloc 4 (`B4 - Creador de Meravelles`, `Director Creatiu`) i Bloc 5 (`B5 - Enginyer de Blocs`), corregint *"Cerca"* → *"Buscadors Web"* i sincronitzant tot amb Supabase.
- [x] **4.10. Desbloqueig Progressiu dels Nivells de Mecanografia (Blindat):**
  - Control real per classe des del Panell Docent (`0` = tancat totalment sense caixa d'escriptura), bloqueig actiu i atorgament d'XP **1 sola vegada per nivell superat**.
- [x] **4.11. Tenda de Recompenses Operativa (17 Privilegis + Pack de 6 Avatars Exclusius 🪙):**
  - Oberta i funcional a Supabase (`beneficis_cataleg`, `beneficis_adquirits`), modal de confirmació, historial de compres de l'alumne, desbloqueig automàtic del Pack de 6 Avatars (`1 🪙`), pestanya `🛍️ Compres Tenda` al panell docent i finestra emergent automàtica en temps real (cada 15 s) per al professor.
- [x] **4.12. Suport funcional del Títol Personalitzat al Rànquing (`BEN_AVATAR_VIP`):**
  - Desbloqueig automàtic en comprar-lo a la Tenda (`2 🪙`), editor interactiu al Perfil (etiqueta màx. 24 caràcters + 8 icones + 5 colors + vista prèvia), visualització al Rànquing (Podi i taula) i a la Navbar, persistència en directe a Supabase (`escapeEstat._titolVip`), compatible amb mode simulació i editable/moderable pel professorat des de la fitxa d'alumne.

---

## 👨‍🏫 5. Panell de Gestió Docent (Admin)
- [x] **5.1. Taula de qualificacions amb 3 columnes de punts:**
  - Punts Insígnies, Punts Plataforma Web i Total Acumulat XP amb nivell automàtic.
- [x] **5.2. Eina d'importació / edició de punts d'Aules:**
  - Edició interactiva inline i modal d'importació massiva per copiar i apegar des d'Excel.
- [x] **5.3. Eina d'assignació d'insígnies manuals:**
  - Modal per alumne per a atorgar/retirar insígnies de mèrit i incidències de convivència.
- [x] **5.4. Mode «Previsualitzar com a alumne» (100% aïllat):**
  - Simulació aïllada (clon en memòria) d'alumnes reals de BCE, FG o `🧪 Demo Avançat` (amb insígnies negatives/progressives d'exemple), sense guardar mai res a `localStorage` ni a Supabase, i neteja neta en tornar al docent.
- [x] **5.5. Eina d'assignació d'insígnies en bloc i Consulta per Insígnia:**
  - Concessió en bloc amb checklist i nova vista clicable al `🏅 Catàleg d'Insígnies` (filtrada per classe i grup, recompte `✓ 16/16` en verd al 100%, i modal amb tots els alumnes que la tenen o estan pendents).
- [x] **5.6. Control d'Aula, Filtres per Classe per Defecte i Refresc en Directe:**
  - Interruptors per classe o `👥 Totes les meues classes` (reptes, mecanografia i Tenda), filtres per defecte per classe a Rànquings/Matriu/Qualificacions/Insígnies, taula de qualificacions compactada (àlies sota el nom sense NIA) i botons `🔄 Actualitzar` en directe.
- [x] **5.8. Separació del Panell Docent en `📊 Punts` (Auditoria XP) i `👥 Alumnes` (`v2.2`):**
  - Pestanya `📊 Punts` dedicada exclusivament a l'auditoria d'XP amb vista **Per Origen** (*Obligatòries Aules*, *Reptes Web*, *Mecanografia*, *Especials*, *Kahoot* separades i *Convivència*) i vista **Per Blocs (B1–B5)**, semàfor de desquadre (`✅ OK` / `⚠️ ±X XP`), alerta `⚠️ MEC` per a insígnies `MEC_04/05` prèvies al Bloc 4, modal detallat línia a línia, botó `🔧 Quadrar` (individual/massiu) i CSV desglossat.
  - Nova pestanya `👥 Alumnes` per a la gestió operativa diària (mèrits, convivència, CiberCoins, edició, simulació, altes/importacions i insígnia en bloc).
- [ ] **5.7. Migració del grup AD (Alfonso) i canvi de contrasenya d'Alfonso *(No prioritari de moment)*:**
  - Bolcar l'alumnat i les notes del grup AD quan el docent les facilite, i canviar la contrasenya inicial del compte `alfonso`.

---

## 📚 6. Continguts Pedagògics
- [x] **6.0. Tour Virtual i Escape Room de Consolidació del Bloc 1 (Primer Contacte a l'Aula):**
  - **Tour Virtual (`B1_R0` - 🏆 +25 XP):** Recorregut guiat en 7 estacions (incloent la nova Estació 7 del Reglament de Convivència) + qüestionari de 7 preguntes amb respostes equilibrades (`B, C, A, B, C, B, A`) i persistència en `localStorage` perquè mai s'esborren les seleccions.
  - **Escape Room Digital (`B1_FINAL` - 🏆 +50 XP):** 4 fases interactives depurades i control d'accés estricte per classe.
- [ ] **6.1. Continguts del Bloc 2 (a partir del Repte 2: Maquinari / Hardware) i següents Blocs (3, 4 i 5) *(No prioritari de moment)*:**
  - Desenvolupar el Repte 2 (`B2_R2`) fins al Repte 7 (`B2_R7`) seguint l'estructura d'èxit del Repte 1, i posteriorment els reptes dels Blocs 3, 4 i 5.
- [ ] **6.2. Disseny i redisseny gràfic d'insígnies (`54/80` en 3D • `26` en SVG fosc-neó provisional • `0` retro pixelats!):**
  - ~~**Tanda 1 (12 imatges — COMPLETADA ✅):** `N11 - Ciberguardià Digital` 3D definitiva (12/12 nivells complets!), **3 de Podi Kahoot** i **8 Negatives / Convivència**.~~
  - ~~**Tanda 2A (11 imatges — COMPLETADA ✅):** `TROFEU_PLATI`, `MEC_01`–`MEC_04` i `ESP_01`–`ESP_06` (a regenerar simplificades al final).~~
  - ~~**Tanda 2B (12 imatges — COMPLETADA ✅):** `MEC_05` (5/5 Meca!), `B1_R0`, `B1_FINAL`, `B4_P1`, `B4_P2`, `B5_P1` i `B1_A1`–`B1_A6`.~~
  - ~~**Tanda 3A parcial + 19 SVG provisionals (COMPLETADA ✅ — 02/12):** 8 imatges 3D (`B1_A7`–`B1_A12` tancant Bloc 1 al 100% + `B2_R1`–`B2_R2`) i substitució dels 19 escuts retro pixelats restants per SVG vectorials fosc-neó (`B2_R3`–`B2_R7`, `B3_P1`–`B3_P4`, `B1_OK`–`B5_OK`, `B1_PRO`–`B5_PRO`).~~
  - **Tanda 3B — Dimarts 8 des. · `14:10 h` (9 imatges 3D):** `B2_R3`–`B2_R7` (5) + `B3_P1`–`B3_P4` (4) → 100% Activitats Curriculares (`63/80`).
  - **Tanda 4 — Dimarts 8 des. · `~19:15 h` (10 imatges 3D):** `B1_OK`–`B5_OK` (5 verd esmeralda) + `B1_PRO`–`B5_PRO` (5 or reial) → 100% Blocs i PRO (`73/80`).
  - **Tanda 5A — Dimecres 9 des. · matí (7 imatges 3D):** `ESP_07`–`ESP_13` en nou estil morat net sense ales → **80/80 en 3D**.
  - **Tanda 5B — Dimecres 9 des. · vesprada (7 imatges 3D):** Regeneració simplificada d'`ESP_01`–`ESP_06` sense ales ni jerarquia de nivells + `MEC_04` (*Precisió Quirúrgica*) en hexàgon net ambre/taronja com `MEC_05` → **80/80 100% homogènies!**
- [x] **6.3. Nou Gimnàs de Mecanografia (estil AgileFingers — 25 Lliçons en 5 Blocs de 5):**
  - 25 lliçons progressives × 3 fases obligatòries (75 exercicis de 120–260 caràcters), 500 XP exactes (15/25/30 XP), control de precisió/PPM mínims (88%→92%, 15→22 PPM), ordre seqüencial obligatori, teclat visual en directe i control docent de 5 blocs (`0 / 5 / 10 / 15 / 20 / 25`).
  - Afegides 6 noves insígnies i categoria pròpia **`⌨️ MECANOGRAFIA`** a Vitrina, filtres, Catàleg Docent i Supabase: `MEC_01` (Bronze Blocs 1–3), `MEC_02` (Plata Bloc 4), `MEC_03` (Mestre del Teclat Bloc 5 + `1 🪙`), `MEC_04` (Precisió Quirúrgica: **0 errades reals en les 3 fases + ≥25 PPM, només Blocs 4–5**, +50 XP i **`+1 🪙` al 1r de cada classe**), `MEC_05` (Dit de Llamp: **≥40 PPM i ≥95% en les 3 fases, només Blocs 4–5**, +50 XP i **`+1 🪙` al 1r de cada classe**) i `ESP_13` (Ciberciutadà Exemplar, desactivada per defecte a Supabase).
- [x] **6.5. Blindatge del teclat del Gimnàs de Mecanografia (LliureX/Windows, Bloq Mayús i feedback visual):**
  - Captura global `keydown` + suport IME/`isComposing` per a accents i LliureX (sense perdre mai el focus en clicar el teclat visual o fora), bàner d'alerta de `⚠️ Bloq Mayús` i flaix roig amb indicació de la tecla polsada vs esperada en cometre errades.
- [ ] **6.4. Omplir els Continguts Interactius del Bloc 1 (Identitat Digital) *(No prioritari — curs que ve)*:**
  - Desenvolupar les 12 activitats interactives a la web corresponents a les tasques d'Aules del Bloc 1 de cara al curs que ve, per tal que tinguen el mateix format que el Bloc 2 (incloent l'opcional *Joc de Programació*).
- [ ] **6.6. Noves activitats opcionals per als Blocs 2–5 *(No prioritari de moment)*:**
  - Dissenyar i incorporar noves activitats opcionals per als pròxims blocs (B2–B5) per anar ampliant la barra d'Activitats Opcionals.
- [ ] **6.7. Ampliació del Gimnàs Digital (propostes a valorar — 100% autocorregibles) *(No prioritari de moment)*:**
  - **1. ⚡ Dreceres de Teclat (*Shortcuts*):** rondes ràpides amb captura real (`Ctrl+C`, `Ctrl+V`, `Ctrl+Z`, `Ctrl+A`, `Ctrl+F`, `Ctrl+B`...) i ratxa cronometrada.
  - **2. 🕵️ Detector de Phishing i Estafes (*CiberEscut*):** partides breus «✅ Segur vs 🚨 Estafa» sobre correus, SMS, perfils i URLs amb explicació de les pistes.
  - **3. 🖱️ Precisió de Ratolí, Trackpad i Extensions (*Aim & Drag*):** clic precís, doble clic, clic dret i arrossegar fitxers a la carpeta correcta segons extensió (`.docx`, `.jpg`, `.mp3`, `.pdf`).
  - **4. 🔢 Laboratori de Bits, Bytes i Binari (Bloc 2):** bombetes/interruptors binaris (`16-8-4-2-1`) i duels ràpids de mides d'arxiu (`KB`, `MB`, `GB`, `TB`).
  - **5. 🧩 Vocabulari TIC Exprés (Repàs pre-Kahoot):** mini-joc de 60 s per bloc (*Hardware vs Software*, *Perifèrics E/S/Mixt*, definicions ràpides).
  - **6. 🔤 Sopes de Lletres i Mots Encreuats (*Crucigrames*) Progressius (només amb definicions):** nivells de dificultat creixent per blocs on només s'ofereixen les definicions (sense donar la paraula, com a la Fase 1 de l'Escape Room) i l'alumnat ha d'encertar i localitzar/completar els conceptes digitals.

---

## 📱 7. Eines i Productivitat Docent
- [x] **7.1. Configuració i Guia del Remote Controller d'Antigravity:**
  - Explicat el procediment complet: activar *Enable Remote Control* a Ajustos (`Ctrl + ,` > *Application*) i instal·lar el panell `antigravity.google.com` al mòbil com a Web App per a rebre notificacions push en temps real.

---

## 🗣️ 8. Criteris Lingüístics i Vocabulari Valencià
- [x] **8.1. Adaptació al Valencià d'Ús Habitual d'Aula:**
  - Substituït **«lliurar»** per **«entregar»** (i derivats), **«cercar»** per **«buscar»** (i derivats), i unificades formes valencianes (*guardar*, *este/esta*, *mantindre/tindre*, *apegar*, *polsar*, *aprén*, *dona*, *dos*, *xicotet*, *mida*, *eres*) a tots els fitxers modulars i a `bundle.js`.
