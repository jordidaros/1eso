# Estat del Projecte i Full de Ruta

**Projecte:** Plataforma Web Educativa - *Taller de Relacions Digitals Responsables (1r ESO)*  
**Centre:** IES Benigasló (Curs 2026-2027)  
**Professors:** Jordi Daròs i Alfonso  
**Data d'actualització:** 3 de desembre de 2026 (22:50)

---

## 📌 Estat Actual de la Plataforma

0. **Actualitzacions recents (3 de desembre de 2026 — Sessió de vesprada/nit):**
   - **Tenda ampliada a 19 privilegis + Gestió Actiu/Amagat dins de `🛍️ Compres` (`admin.js`, `state.js`, `tenda.js`, `supabaseClient.js`, `supabase_security_migration.sql`):**
     - Afegit el panell desplegable **`⚙️ Catàleg Tenda (X/19 actius)`** dins de `🛍️ Compres` (filtres `Tots / Actius / Amagats` + `👁️ Actiu` / `🙈 Amagat` sincronitzat a Supabase via `rpc_admin_update_benefici_actiu`).
     - Actualitzat el catàleg a **19 privilegis (`1 a 5 🪙`)** i sincronitzat a Supabase: `BEN_EXPOSICIO` sense referència al Bloc 4, `BEN_TECNIC` atorgant automàticament `ESP_02` (*Mentor Digital*, +50 XP), `BEN_COMODI` a `1 🪙`, `BEN_PUNT_EXTRA` a `2 🪙`, `BEN_KAHOOT` amb tema triat pel professor, `BEN_JOCS` i `BEN_JOCS_CLASSE` a `15 min` de *joc lliure*, i dos nous: **`BEN_INSIGNIA_ESPECIAL` (`3 🪙`)** i **`BEN_INSIGNIA_KAHOOT_OR` (`5 🪙`, atorgament automàtic de `KHT_01` +100 XP sense duplicats)**.
   - **Vitrina amb Progrés cap al Trofeu Platí (`vitrina.js`):**
     - Nova barra principal destacada **`💎 Progrés Trofeu Platí`** (`X / 68` actius, excloent Plata/Bronze Kahoot i el propi Platí) + barra secundària discreta **`🎖️ Total col·lecció`** (`Y / 71`).
   - **Panell Unificat de Tasques i Progrés + Icones + Colors Refinats (`3.5` — `dashboard.js`, `admin.js`) i Tour Virtual (`B1_R0`) al dia:**
     - **Vista d'Alumne unificada (`dashboard.js`):** Les 28 tasques curriculars i la barra d'Opcionals + Gimnàs ara van **una just baix de l'altra** dins del mateix contenidor, amb **capçalera unificada**, **un únic quadre de detall interactiu** i **una sola llegenda compartida** idèntica a la del panell docent.
     - **Colors, icones i barres de progrés homogenis (`dashboard.js` i `admin.js`):** Curriculars i blocs de Meca pendents d'obrir amb **`⏳`**; activitat opcional passada/tancada en **gris neutre sòlid (`slate-600`) amb `🔒`** (sense creu); els 5 blocs del **Gimnàs de Mecanografia** com a **barres de progrés** (pista fosca neta `slate-800` amb vora taronja + farciment **taronja viu `#f97316`**, verd `✓` al `5/5`); i comptadors finals **separats** (`0/1 opt.` i `0/5 gym`).
     - **Tour Virtual (`B1_R0` — `continguts.js`, `repteEngine.js`) actualitzat per al curs que ve:** Actualitzades Estació 2 (panell unificat amb `⏳` / `🔒` i barres taronges), Estació 5 (obertura progressiva del Gimnàs + `MEC_04`/`MEC_05` Blocs 4–5 + `🥇 +1 🪙` al 1r de classe) i Estació 6 (Tenda amb 19 privilegis d'1 a 5 🪙). Compilat `js/bundle.js` i actualitzat `index.html?v=20261203_2250`.
   - **Correcció definitiva del teclat del Gimnàs de Mecanografia (`mecanografia.js`):**
     - Implementada captura híbrida robusta amb escolta global `keydown` (ja no es perd el focus en clicar el teclat visual o fora de la caixa) + input auxiliar fora de flux amb protecció `isComposing` / `compositionend` per a accents i equips LliureX/IBus.
     - Afegida detecció en temps real de **`⚠️ Bloq Mayús` (Caps Lock)**, flaix roig visual al cursor i missatge instantani de la tecla polsada vs esperada quan s'equivoca (incloent avís específic de majúscules/minúscules), i corregit l'indicador del rànquing (`Lliçó X / 25`).
   - **Regles refinades de `MEC_04` (*Precisió Quirúrgica*) i `MEC_05` (*Dit de Llamp*) + `+1 🪙` al 1r de cada classe (`state.js`, `supabaseClient.js`, `gamificacio.js`, `mecanografia.js`):**
     - Només s'atorguen automàticament en lliçons dels **Blocs 4 i 5 (lliçons 16 a 25, on s'utilitza tot el teclat)**: **`MEC_04`** exigix estrictament **`0 errades reals` en les 3 fases + mínim `25 PPM`** (sense arrodoniments), i **`MEC_05`** exigix **`≥ 40 PPM` i `≥ 95%` en les 3 fases**.
     - **Premi `🥇 1r de la classe! +1 🪙`:** En desbloquejar `MEC_04` o `MEC_05`, el sistema comprova (en memòria i a `alumne_insignies` de Supabase) si és el primer alumne de la seua classe (`BCE`, `FG`, `AD`) i li atorga automàticament **1 CiberCoin extra** amb avís daurat al modal de celebració. Indicat tant a les insígnies com a la barra del Gimnàs.
   - **Nou Panell Docent reorganitzat: separació de `📊 Punts` (Auditoria XP) i `👥 Alumnes` (`admin.js`, `state.js`):**
     - **`📊 Punts`:** Vista **`🧱 Per Blocs (B1–B5)` per defecte** + alternança a **`📊 Per Origen`** (*Obligatòries Aules*, *Reptes Web*, *Mecanografia*, *Especials*, *Kahoot* separades i *Convivència*), semàfor automàtic d'auditoria (`✅ OK` / `⚠️ ±X XP`, mostrant el botó `🔧 Quadrar` només quan hi ha algun desquadre), alerta `⚠️ MEC` per a `MEC_04/05` prèvies al Bloc 4, modal detallat línia a línia (`🔍`) i CSV desglossat.
     - **`👥 Alumnes`:** Nova pestanya operativa del dia a dia (alumnat, àlies, Títol VIP, NIA, nivell, CiberCoins, resum d'insígnies/convivència, `🏅 Mèrits` amb Especials/Kahoot/Meca separades, `✏️ Editar`, `👁️ Simular`, afegir/importar alumnes i `🏅 Insígnia en Bloc`).
     - Compilat `js/bundle.js` i actualitzat `index.html?v=20261203_1808`.

0.00. **Actualitzacions prèvies (2 de desembre de 2026 — Sessió de matí/migdia):**
   - **Substitució provisional dels 19 escuts retro pixelats per SVG vectorials fosc-neó (`0` escuts retro a tota la web!):**
     - Generats **19 SVG vectorials `512×512`** en estil fosc-neó (`#060d19`, escut cibernètic metàl·lic amb doble neó, sense text ni emojis) per a **`B2_R3`–`B2_R7`** i **`B3_P1`–`B3_P4`** (9 escuts blau/cian), **`B1_OK`–`B5_OK`** (5 escuts verd esmeralda) i **`B1_PRO`–`B5_PRO`** (5 escuts or reial amb estrella superior). Retirats els 19 fitxers retro antics, actualitzat `gamificacio.js`, compilat `js/bundle.js` i actualitzat `index.html?v=20261202_1354` (`80/80` verificats, `missing=0`).
   - **Tanda 3A parcial d'Imatges 3D Completada (8/12 abans d'esgotar quota setmanal → `54/80` en 3D definitiu, Bloc 1 al 100% (14/14)!):**
     - Generats, optimitzats (`512×512` JPG, 27–32 KB) i integrats amb el mateix escut cibernètic gris metàl·lic + doble neó blau/cian net (sense ales ni corones): les **6 activitats restants del Bloc 1** (`B1_A7`–`B1_A12`: Avatar Creat, Investigador, Cibersegur, Netiquetat, Influencer, Test Superat — deixant **tot el Bloc 1 al 100% en 3D**) i les **2 primeres del Bloc 2** (`B2_R1` Estructurador Digital i `B2_R2` Tècnic de Hardware, passant de `.png` a `.jpg` i retirant els antics `.png`).
     - Actualitzats `gamificacio.js`, `vitrina.js` (`rounded-2xl` a targeta i modal), compilat `js/bundle.js` i actualitzat `index.html?v=20261202_1326` (`80/80` fitxers verificats, `missing=0`). En iniciar sessió docent, `state.js` sincronitza automàticament les 2 rutes `.jpg` noves a `insignies_cataleg` de Supabase.
     - **Quota d'imatges esgotada (límit setmanal):** El model d'imatges (`gemini-3.1-flash-image`) ha reportat reinici de quota el **8 de desembre de 2026 a les 14:05 h** (`13:05 UTC`). Queden pendents `B2_R3`–`B2_R7` (5), `B3_P1`–`B3_P4` (4), `B1_OK`–`B5_OK` (5), `B1_PRO`–`B5_PRO` (5) i les Especials (`ESP_07`–`ESP_13` + simplificació d'`ESP_01`–`ESP_06`).
   - **Millores d'UX i Reglament de Convivència + Tenda (`v2.1.1`):**
     - **Tenda congelada durant sancions actives (`state.js`, `tenda.js`, `vitrina.js`, `repteEngine.js`):** Mentre un alumne tinga una sanció activa bloquejant la destacada (7 dies directes, 14 dies progressives 5/5 o tot el curs *El Troll*), les seues CiberCoins continuen intactes però no pot bescanviar privilegis a la Tenda (bàner informatiu roig + botons bloquejats + actualització del Reglament i Estació 7 del Tour).
     - **Vitrina més neta i accessible (`vitrina.js`):** Eliminat l'scroll horitzontal dels filtres d'insígnies (noms curts en 1 sola fila amb `flex-wrap`), afegit accés directe adaptatiu `🛡️/⚠️ Normes de Convivència ↓` a la capçalera Hero (amb *scroll* suau a `#seccio-convivencia`) i vores arredonides `rounded-2xl` al modal de detall de les noves insígnies 3D.
     - **Panell Docent en 1 sola fila (`admin.js`):** Pestanyes compactades a noms breus amb *tooltip* (`🎛️ Blocs`, `📋 Tasques`, `📊 Punts`, `🛍️ Compres`, `🔐 Usuaris`, `🏅 Insígnies`, `☁️ Núvol`). Compilat `js/bundle.js` i actualitzat `index.html?v=20261202_1715`.
   - **Enduriment de Seguretat RGPD + Estructura Neta de Supabase (`v2.1`):**
     - **Neteja del repositori públic de GitHub:** Eliminades totes les dades reals d'alumnat (noms, NIAs, notes) i contrasenyes docents de `defaultStudents.js`, `bundle.js` i `README.md`. Creat `.gitignore` per a excloure `scratch/`, `Continguts/` i fitxers Excel (`*.xlsx`) de pujades futures.
     - **Columnes dedicades a `alumnes`:** Separats `convivencia` i `titol_vip` en columnes JSONB pròpies (amb migració automàtica des d'`escape_estat`, que ara queda exclusiu per a l'Escape Room).
     - **RLS + RPCs `SECURITY DEFINER` (`supabase_security_migration.sql`):** Tancat l'accés directe anònim a `professors`, `alumnes` i `vista_resum_alumnes`; verificació de credencials al servidor amb tokens de sessió (12 h); el rànquing públic d'alumnat (`rpc_get_ranquing_public`) només retorna àlies, avatars, punts, insígnies i títol VIP (mai `nom_real`, `nia` ni `password`); les accions docents i canvis de configuració/tenda queden protegits per sessió docent; i en tancar sessió es neteja el `localStorage` d'alumnes/professors.
   - **Tanda 2B (Sense Especials) d'Imatges 3D Completada (12/12 → `46/80` en 3D definitiu, `0` SVG fora d'Especials!):**
     - Generats, optimitzats (`512×512` JPG, 28–40 KB) i sincronitzats a Supabase (`insignies_cataleg`): **`MEC_05`** (*Dit de Llamp*, tancant `5/5` Mecanografia en hexàgon net sense ales), les **5 activitats que tenien SVG provisional** (`B1_R0` Tour Virtual, `B1_FINAL` Escape Room, `B4_P1` Creador de Meravelles, `B4_P2` Director Creatiu, `B5_P1` Enginyer de Blocs) i les **6 primeres activitats del Bloc 1** (`B1_A1`–`B1_A6`: Mailer, Auler, Perfilat, OneDriver, Horari Digital, Connectat).
     - **Nou criteri estètic aplicat (feedback docent):** Escut cibernètic homogeni gris metàl·lic + neó blau/cian per a totes les activitats curriculars, **sense ales, sense corones ni escalada de nivells**, amb icona central 3D neta i llegible fins i tot en mida menuda. Retirats els 6 SVG substituïts (`80/80` fitxers verificats, `missing=0`).
     - **Especials aparcades de moment:** Es deixen pendents per al final (`ESP_07`–`ESP_13` + revisió/simplificació d'`ESP_01`–`ESP_06` sense ales ni jerarquia de nivells).
     - Compilat `js/bundle.js`, actualitzat `vitrina.js` (`rounded-2xl` als 11 nous escuts 3D) i `index.html?v=20261202_0817`. Pròxim reinici de quota d'imatges: `~13:15 h`.

0.0a. **Actualitzacions prèvies (1–2 de desembre de 2026 — Sessió nocturna):**
   - **Tanda 2A d'Imatges 3D (11/12 completades → `34/80` definitives!):**
     - Generats, optimitzats (`512×512` JPG, 39–61 KB) i sincronitzats a Supabase (`insignies_cataleg`): **`TROFEU_PLATI`** (*Trofeu Platí 100%*), **4 de Mecanografia** (`MEC_01`–`MEC_04`: Bronze, Plata, Or i Precisió Quirúrgica) i **6 Especials** (`ESP_01`–`ESP_06`, amb ribet or a `ESP_04` i `ESP_05`), retirant els 11 SVG provisionals antics (`80/80` fitxers verificats, `missing=0`).
     - Pendent per a la pròxima tanda (reinici de quota a les `05:05 h`): **`MEC_05`** (*Dit de Llamp*) + **Tanda 2B** (`ESP_07`–`ESP_13`, `B1_R0`, `B1_FINAL`, `B4_P1`, `B4_P2`, `B5_P1`).
   - **Nova Barra Superior de Perfil Compacta amb Desplegable (`navbar.js`):**
     - Redissenyat el bloc d'alumne a `44 px` d'alt (sense sobreeixir mai dels `64 px` de la barra): píndola independent de `🪙 CiberCoins` + píndola compacta amb **Avatar**, **Emblema real de Nivell (`N1`–`N12`)**, **Medalla Destacada / Sanció**, Àlies+Grup, XP i barra fina d'XP integrada a la vora inferior.
     - **Botó de so amagat de la barra** per a l'alumnat i integrat dins del **desplegable sòlid del perfil** junt amb el progrés detallat d'XP, accés a la Vitrina, `Avatar / VIP` i `Eixir de la sessió`.
   - **Tour Virtual (`B1_R0`) actualitzat, pas a pas i amb 14 preguntes:**
     - Eliminades totes les mencions d'«En construcció / Pròximament» al Gimnàs (ara *«🔒 Tancat de moment»* amb 5 blocs / 25 lliçons) i a la Tenda (ara *«✅ En marxa i operativa — 17 privilegis»*).
     - Guia reorganitzada en **targetes de punts curts** i **navegació pas a pas** (una estació per pantalla amb pestanyes, comptador de visitades i botó `📋 Veure totes` desbloquejat en acabar).
     - Test ampliat de 7 a **14 preguntes** (2 per estació, distribució 5/5/4 i etiqueta `📍 Estació X` clicable), **bloquejat fins a visitar les 7 estacions**.
     - Compilat `js/bundle.js` i actualitzat `index.html?v=20261202_0010`.

0.0. **Actualitzacions prèvies (1 de desembre de 2026 — Sessió de matí/vesprada):**
   - **Categoria Pròpia `⌨️ Mecanografia` + 24 Emblemes Vectorials SVG provisionals (`6.2`):**
     - Separades les 5 insígnies de Mecanografia (`MEC_01`–`MEC_05`) en la seua pròpia categoria (`MECANOGRAFIA`, taronja/àmbar), secció dedicada i filtre a la Vitrina i al Catàleg Docent (igual que Kahoot), sincronitzat a Supabase i comptat al Trofeu Platí.
     - Generats **24 emblemes vectorials SVG 512×512** (estil fosc `#0b1120` + metàl·lic + neó, sense text ni emojis) per a totes les insígnies pendents o duplicades (`MEC_01`–`MEC_05`, `TROFEU_PLATI`, `ESP_01`–`ESP_13`, `B1_R0`, `B1_FINAL`, `B4_P1`, `B4_P2`, `B5_P1`), sincronitzats a Supabase (`80/80` fitxers verificats, `missing=0`) i compilats a `js/bundle.js` (`index.html?v=20261201_1952`).
     - Pla complet per homogeneïtzar el **100% del catàleg (80/80)** en **5 tandes de 10–12 imatges 3D** (`23` ja definitives + `57` pendents): `Tanda 2A` (5 Meca + Platí + `ESP_01`–`06`), `Tanda 2B` (`ESP_07`–`13` + `B1_R0`/`B1_FINAL`/`B4_P1`/`B4_P2`/`B5_P1`), `Tanda 3A` (`B1_A1`–`A12`), `Tanda 3B` (`B2_R1`–`R7` + `B3_P1`–`P4`) i `Tanda 3C` (`B1_OK`–`B5_OK` + `B1_PRO`–`B5_PRO`).
   - **Tanda 1 d'Imatges 3D Completada (12/12 Nivells + 3/3 Kahoot + 8/8 Negatives definitius!):**
     - Generats i optimitzats (512×512 JPG) **`N11 - Ciberguardià Digital`** (tancant els 12 emblemes de nivell en 3D), les **3 medalles de Podi Kahoot** (`ins_kahoot_1/2/3.jpg`, circulars amb llorer i copa `1`/`2`/`3`) i les **8 insígnies Negatives / Convivència** (`Ins_Neg_01` a `Ins_Neg_08`, octògons industrials fosc-roig neó amb *El Troll* blindat amb punxes). Eliminats tots els SVG provisionals i noms antics amb accents, sincronitzat a Supabase i compilat a `bundle.js?v=20261201_1934`.
   - **Nou Gimnàs de Mecanografia estil AgileFingers (`6.3` — 25 Lliçons en 5 Blocs + 6 Noves Insígnies):**
     - Redissenyat el curs complet a 25 lliçons × 3 fases obligatòries (75 exercicis progressius, 500 XP exactes), precisió/PPM mínims (88%→92% i 15→22 PPM), ordre seqüencial obligatori, teclat visual en directe i panell docent de 5 blocs (`0 / 5 / 10 / 15 / 20 / 25`).
     - Afegides 6 noves insígnies (i sincronitzades a Supabase): `MEC_01` (Bronze Blocs 1–3), `MEC_02` (Plata Bloc 4), `MEC_03` (Mestre del Teclat Bloc 5 + `1 🪙`), `MEC_04` (Precisió Quirúrgica 100%, +50 XP), `MEC_05` (Dit de Llamp ≥40 PPM i ≥95%, +50 XP) i `ESP_13` (Ciberciutadà Exemplar, creada **desactivada** per defecte per valorar-la).
   - **Títol Personalitzat VIP al Rànquing (`4.12` — `BEN_AVATAR_VIP`):**
     - Implementat el flux complet en comprar-lo a la Tenda (`2 🪙`): desbloqueig instantani sense compres duplicades, editor al modal de Perfil (text fins a 24 caràcters, 8 icones, 5 estils de color i vista prèvia en viu), píndola VIP visible al Podi i taula del Rànquing + indicador a la Navbar, persistència a Supabase (`escapeEstat._titolVip`), mode simulació aïllat i camp de moderació/edició docent a la fitxa d'alumne.
   - **Unificació de Noms i Descripcions d'Insígnies B2–B5 (`4.9`):**
     - Revisats i unificats tots els noms de rol i descripcions netes (sense doble camp innecessari) per a Bloc 2 (`B2 - Estructurador Digital` … `Visionari Digital`), Bloc 3 (`B3 - Rastrejador Web`, `Detectiu Disney`, `Historiador Digital`, `Valler Expert`), Bloc 4 (`B4 - Creador de Meravelles`, `Director Creatiu`) i Bloc 5 (`B5 - Enginyer de Blocs`), adaptant *"Cerca"* → *"Buscadors Web"* i sincronitzant el catàleg a Supabase (`insignies_cataleg`).
   - **Redisseny dels 12 Emblemes de Nivell (`N1` a `N12`) — Estil Gaming 3D Metàl·lic + Neó:**
     - Generats i optimitzats (`512×512` JPG, 25–60 KB) els emblemes definitius **`N1` a `N10` i `N12`** sobre fons fosc `#0b1120`, sense text ni XP dins i amb evolució progressiva (hexàgon ferro → doble bisell i galons → ales metàl·liques → ales i corona).
     - Eliminat l'accent problemàtic de `Ins_Nivell_02_Encés.jpg` → `Ins_Nivell_02_Ences.jpg`, i afegit l'emblema provisional en SVG d'alta qualitat per a **`N11 - Ciberguardià Digital`** (`Ins_Nivell_11_CiberguardiaDigital.svg`) fins al reinici de la quota d'imatges IA (**19:05h**).
     - Actualitzats `gamificacio.js`, `vitrina.js` (vores `rounded-2xl` als emblemes de rang), `js/bundle.js` (verificat al 100% sense errors) i `index.html` (`?v=20261201_1435`).
     - **Pla preparat per continuar a partir de les 19:05h** (en dos tandes per quadrar amb la quota):
       - *Tanda 1 (12 imatges):* `N11` definitiva 3D + **3 Podi Kahoot** (medalles circulars amb llorer i `1`/`2`/`3`) + **8 Negatives / Convivència** (octògons d'alerta neó roig, amb *El Troll* blindat amb punxes).
       - *Tanda 2 (13 imatges):* **12 Especials** (`ESP_01`–`ESP_12`, blasons-estrella morats amb ribet or a `ESP_04`/`ESP_05`/`ESP_10`) + **Trofeu Platí** propi (`Ins_Trofeu_Plati.jpg`, separat d'`ESP_07`).
   - **Correcció crítica de Mecanografia i Reversió a Supabase:**
     - Corregit el bloqueig real quan `mecaMaxLevel = 0` (sense caixa d'escriptura activa), separat el valor real de classe (`getClassMecaMaxLevel`) del rol docent, limitat l'atorgament d'XP a **1 sola vegada per nivell superat**, i revertits a Supabase els 58 registres i punts indeguts dels 13 alumnes d'FG (conservant els +25 XP del Tour `B1_R0` i reajustant nivells).
   - **Tenda de CiberCoins 100% Operativa (17 Privilegis + Pack de 6 Avatars):**
     - Oberta a Supabase (`botiga_oberta = true`) amb 17 privilegis (incloent `+1 punt en una pràctica`, `Escollir parella`, `Escollir temàtica Kahoot` i `🎭 Pack de 6 Avatars Exclusius` per `1 🪙` amb desbloqueig automàtic al selector d'avatars).
     - Nova pestanya **`🛍️ Compres Tenda`** al Panell Docent (llistat global + aprovar/aplicar/retornar 🪙), interruptor d'obertura a Control d'Aula i **finestra emergent automàtica** cada 15 s al docent quan entra una nova compra.
   - **Nou Sistema de Convivència (8 Insígnies d'Atenció — Directes i Progressives 5/5):**
     - 4 Progressives (`El Pesat`, `Fora de Joc`, `Trencacables` `-10 XP`/avís; `Mòbilmaníac` `-20 XP`/avís → al `5/5` insígnia + bloqueig destacada **14 dies**) i 4 Directes (`Absent`, `Escapista`, `El Fotocòpia` `-50 XP`, bloqueig **7 dies**; `El Troll` `-100 XP`, bloqueig **tot el curs**).
     - Controls `+1/-1` i `🔓 Desbloquejar` al panell docent, marc roig + `⚠️` al Navbar/Rànquing, Reglament visible per defecte al peu de la Vitrina i nova **Estació 7** al Tour Virtual.
   - **Millores d'UX, Filtres, Tour Virtual i Aïllament de Previsualització:**
     - Test del Tour Virtual equilibrat (`B, C, A, B, C, B, A`) i blindat amb persistència a `localStorage`.
     - Filtres per defecte per classe a Rànquing, Mecanografia, Matriu, Qualificacions i Catàleg d'Insígnies (on ara es pot clicar cada insígnia per veure qui la té i qui falta, amb `✓ 16/16` en verd al 100%).
     - Taula de qualificacions compactada (àlies davall del nom sense NIA), retirada pestanya *Opinions*, botons `🔄 Actualitzar` en directe a Rànquings/Matriu/Qualificacions/Compres, i mode **Previsualització 100% aïllat** (clon en memòria que mai escriu a Supabase ni deixa sessió residual).
     - Compilat `js/bundle.js` (verificat sense errors sintàctics) i actualitzat `index.html` (`bundle.js?v=20261201_1905`).

0.1. **Actualitzacions prèvies (1 de desembre de 2026 — Sessió nocturna de tancament i sincronització):**
   - **Control Estricte d'Obertura/Bloqueig de Reptes i Escape Room (`B1_FINAL`):**
     - **Correcció del bloqueig universal:** Eliminada l'excepció rígida que tractava el Tour i l'Escape Room com a «universals sempre oberts», la qual impedia que el tancament des del panell s'aplicara a l'alumnat. Ara `isRepteUnlocked` respecta al 100% `config.reptesOberts` per a cada classe tant per a alumnes reals com en la simulació docent (`previewStudent`).
     - **Banner Hero intel·ligent:** Si l'Escape Room està tancat pel professor, el tauler principal ja no el mostra com a acció disponible, sinó que mostra un avís pedagògic de pausa fins a l'inici de la sessió de classe.
     - **Escut al motor de reptes (`repteEngine.js`):** Protecció que bloqueja qualsevol intent d'executar un repte tancat via URL o historial, redirigint directament al Dashboard.
     - **Gestor conjunt per a docents (`👥 Totes les meues classes`):** Afegit un botó a la pestanya Control d'Aula per a poder obrir o tancar qualsevol repte a tots els grups del professor simultàniament amb un sol clic sense desincronitzacions.
   - **Importació i Sincronització de Qualificacions d'Aules (Grups BCE i FG a Supabase):**
     - Sincronitzats els 17 alumnes del grup FG i els 16 alumnes del grup BCE a la base de dades cloud de Supabase (`alumnes` i `alumne_insignies`).
     - Criteri de superació aplicat rigorosament: qualificació inferior a 5 no rep insígnia.
     - **Atorgament automàtic d'Emblemes de Nivell:** Tots els alumnes tenen garantits els seus emblemes de rang oficials (`N1`, `N2`, `N3`, `N4`) en funció dels punts XP acumulats. Auditades 589 assignacions d'insígnies a Supabase amb 0 discrepàncies.
   - **Millores i Correccions a l'Escape Room Digital (`B1_FINAL`):**
     - **Fase 2 (Estació 3):** Solucionat l'error que impedia interactuar amb l'associació de dreceres de teclat i accions de fitxers.
     - **Fase 3 (El Gran Classificador):** Mesclades les posicions inicials dels elements de Hardware/Software i Sistemes Operatius/Apps per a evitar patrons predictibles, i afegida una **nova estació interactiva de classificació de perifèrics** (Entrada, Eixida i Mixtes).
     - **Fase 4 (Test Final de Mestria):** Corregida la distribució de respostes correctes (que abans eren totes la 'A') amb un repartiment heterogeni i equilibrat d'opcions.
   - **Tauler de l'Alumnat (Dashboard):**
     - Pestanya del **Bloc 1 establerta per defecte** com a inicial en lloc del Bloc 5.
     - **Ressaltat de CiberCoins:** Dissenyat un banner d'or brillant i píndoles destacades al modal de novetats del login per a destacar les monedes digitals guanyades i oferir accés directe a la Tenda de Recompenses.
   - **Rànquing de l'Aula:**
     - Corregida la visualització dels noms reals d'alumnes en accedir des del rol de professor o administrador.
   - **Compilació i Cache:**
     - `js/bundle.js` compilat i actualitzat el cache-buster a `index.html` (`bundle.js?v=20261201_0115`).

1. **Actualitzacions prèvies de la vesprada (30/11/2026):**
   - **Nomenclatura i Ordre Oficial d'Insígnies Estandarditzat:**
     - **Reordenació de l'Escape Room (`B1_FINAL`):** Mogut a continuació de totes les activitats curriculars del Bloc 1 (després de `B1_A12`), tant a `gamificacio.js` com a `bundle.js` i a la fulla Excel `SISTEMA_PUNTS_I_NIVELLS.xlsx`.
     - **Prefixo de Bloc Unificat (`BX - Nom`):** Aplicat el format `B1 - Nom` (B1 - Mailer, B1 - Auler...), `B3 - Nom` (B3 - Com Buscar...), `B4 - Nom` (B4 - Presentació Meravelles...) i `B5 - Code.org`.
     - **Format Compacte per al Bloc 2 (`B2RX - Nom`):** Per a evitar títols excessivament llargs, s'ha aplicat el patró `B2R1 - Estructura Bàsica` a `B2R7 - Comentari Personal`.
     - **Unificació de Code.org:** Eliminada la duplicitat de la insígnia Code.org, mantenint exclusivament la referència oficial `B5_P1` (`B5 - Code.org`, 300 XP).
     - **Depuració d'Insígnies PRO de Bloc:** Eliminats els parèntesis, quedant simplificades com a `Bloc 1 PRO` a `Bloc 5 PRO`.
     - **Prefixo per a Insígnies Especials (`ESP - Nom`):** Unificat tot el catàleg de mèrits d'aula i Kahoots amb el prefix `ESP - ` (`ESP - Benvingut`, `ESP - Mentor Digital`... `ESP - Guanyador Kahoot (1r)`).
     - **Acurtament de Noms dels 12 Nivells (`NX - Nom`):** Estandarditzats els 12 nivells d'experiència amb el format curt `N1 - Apagat`, `N2 - Encés`, `N3 - Usuari`... fins a `N12 - Llegenda Digital`, tant a la Vitrina com a la barra superior, rànquing, panell docent, arxiu de gamificació i a la Pestanya 1 de [SISTEMA_PUNTS_I_NIVELLS.xlsx](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive - Conselleria d'Educació/ANTIGRAVITY/26-27/ESO/INFORMÀTICA_WEB/SISTEMA_PUNTS_I_NIVELLS.xlsx).
     - **Sincronització Completa en Codi i Excel:** Actualitzat [gamificacio.js](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive - Conselleria d'Educació/ANTIGRAVITY/26-27/ESO/INFORMÀTICA_WEB/js/data/gamificacio.js), compilat [bundle.js](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive - Conselleria d'Educació/ANTIGRAVITY/26-27/ESO/INFORMÀTICA_WEB/js/bundle.js) i reconstruïda la Pestanya 3 de [SISTEMA_PUNTS_I_NIVELLS.xlsx](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive - Conselleria d'Educació/ANTIGRAVITY/26-27/ESO/INFORMÀTICA_WEB/SISTEMA_PUNTS_I_NIVELLS.xlsx) amb les 58 insígnies numerades del curs i les seues descripcions/criteris a la columna J.
   - **Gestió d'Insígnies Negatives (Penalitzacions):** Es mantenen congelades sense canvis, a l'espera de la revisió i propostes que vol fer el professor.
   - **Automatització de Punts XP i Monedes Digitals (CiberCoins) per Insígnies:** L'atorgament d'una insígnia (manualment o en bloc) suma ara de forma totalment automàtica els seus punts d'experiència (XP) i les monedes digitals associades (`monedes: 1`), registrant el moviment a Supabase (`punts_moviments` i `monedes_moviments`). Si es retira una insígnia, es descompten automàticament tant els punts com les monedes.
   - **Substitució de «Punts Aules (B1)» per «🏅 Punts Insígnies» al Panell Docent:** Eliminada la necessitat d'introduir qualificacions manuals número a número. La taula docent calcula de forma transparent els punts obtinguts per insígnies atorgades, mostrant la nova columna `🏅 Punts Insígnies`, una nova columna per al saldo de `🪙 Monedes` i el KPI superior actualitzat.
   - **Catàleg Oficial d'Insígnies i Excel de Gamificació:** Assignada 1 moneda digital (1 CiberCoin) exclusivament a la Superació de Blocs PRO (`B1_PRO` a `B5_PRO`) i al 1r Podi de Kahoot (`ESP_13`). Totes les altres insígnies queden a 0 monedes pendents que el professor indique directament qualsevol altra assignació. Actualitzat el document Excel `SISTEMA_PUNTS_I_NIVELLS.xlsx` (Pestanya 3: Insígnies del Curs) amb la nova columna oficial `MONEDES (CIBERCOINS)` i els noms d'insígnia correctes.
   - **Càrrega d'Alumnat Real Completada per a FG i BCE:** Els alumnes de la classe **FG** (1r F i 1r G) i dels grups **B**, **C** i **E** ja estan importats a la plataforma. Pendent de carregar/revisar en el seu moment: classe **AD** (1r A i D, grup d'Alfonso).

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

## 🚀 Tasques Pendents (Alineades amb `TODO.md` — 35 completades • 6 pendents)

### 1. Prioritari per a deixar la web al 100%
- **`6.2` Homogeneïtzació completa de les 80 insígnies en estil 3D fosc-neó (`54/80` en 3D • `26` en SVG fosc-neó provisional • `0` escuts retro • `33` imatges 3D pendents incloent regeneració simplificada d'`ESP_01`–`06` i `MEC_04`):**
  - **✅ Ja en 3D (54):** `N1`–`N12` (12), Podi Kahoot `KHT_01`–`KHT_03` (3), Negatives `EN_01`–`EN_08` (8), `TROFEU_PLATI` (1), `5/5` Mecanografia (`MEC_01`–`MEC_05`, amb `MEC_04` anotada per a simplificar a l'estil net de `MEC_05`), **19 Activitats en escut cibernètic net** (**14/14 Bloc 1 al 100%**: `B1_R0`, `B1_A1`–`B1_A12`, `B1_FINAL`; `B2_R1`–`B2_R2`; `B4_P1`, `B4_P2`, `B5_P1`) i 6 Especials (`ESP_01`–`ESP_06`, a regenerar simplificades).
  - **🗓️ Calendari estimat (reinici quota `dimarts 08/12 · 14:05 h`, 33 imatges en 4 tandes):**
    - **Tanda 3B (`dim. 08/12 · 14:10 h`, 9 imatges):** `B2_R3`–`B2_R7` (5) + `B3_P1`–`B3_P4` (4) → 100% Activitats (`63/80`).
    - **Tanda 4 (`dim. 08/12 · ~19:15 h`, 10 imatges):** `B1_OK`–`B5_OK` (5 medallons rodons verd esmeralda) + `B1_PRO`–`B5_PRO` (5 medallons rodons or reial sense llorer) → 100% Blocs (`73/80`).
    - **Tanda 5A (`dimec. 09/12 · matí`, 7 imatges):** `ESP_07`–`ESP_13` en morat net sense ales → **80/80 en 3D**.
    - **Tanda 5B (`dimec. 09/12 · vesprada`, 7 imatges):** Regeneració simplificada d'`ESP_01`–`ESP_06` sense ales ni jerarquia + `MEC_04` (*Precisió Quirúrgica*) en hexàgon net ambre/taronja com `MEC_05` → **80/80 100% homogènies**.
- **`1.5` Reinici net de l'historial de GitHub (1 únic commit `v1.0`):** En acabar les 80/80 insígnies 3D, reiniciar `main` en un sol commit net.

### 2. No Prioritari de Moment (Pròximes Fases / Futur)
- **`5.7` Grup AD (Alfonso) i contrasenya:** Importar alumnat i qualificacions del grup AD quan el docent les facilite, i canviar la contrasenya inicial del compte `alfonso`.
- **`6.1` Continguts del Bloc 2 (`B2_R2` a `B2_R7`) i Blocs 3, 4 i 5:** Desenvolupar els reptes a mesura que avance el curs (començant per `B2_R2` — Maquinari / Hardware).
- **`6.4` Continguts interactius del Bloc 1 (Identitat Digital):** Desenvolupar les 12 activitats interactives i el *Joc de Programació* (`ESP_07`) de cara al curs que ve.
- **`6.6` Buscar i afegir noves activitats opcionals:** Anar incorporant noves activitats opcionals per als Blocs 2–5 a la barra d'Activitats Opcionals.
