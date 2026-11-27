# ⚡ Plataforma Interactiva: Taller de Relacions Digitals Responsables (1r d'ESO)
### IES Benigasló • La Vall d'Uixó (Curs 2026-2027)

Plataforma educativa web gamificada dissenyada específicament per a la matèria optativa de **Taller de Relacions Digitals Responsables (1r d'ESO)** a la Comunitat Valenciana.

---

## 🎯 Característiques Principals

1. **Gamificació i Puntuació (XP):**
   - L'alumnat supera reptes interactius (*drag & drop*, classificadors de components, qüestionaris amb feedback immediat, convertidors de bytes, inspectors d'ergonomia).
   - Acumula punts per activitat i bloc.
2. **Atenció a la Diversitat / Fast-Finishers:**
   - ⌨️ **Gimnàs de Mecanografia:** Per a l'alumnat que acaba prompte a classe, amb fila guia (`asdf - jklñ`), caràcters valencians (`ç`, accents, `·`) i vocabulari tecnològic en valencià. Mesura de PPM (Paraules Per Minut) i precisió.
3. **Classificació i Rànquing Dinàmic:**
   - Podi dels 3 millors i taula de puntuacions.
   - Filtres: *La meua classe* (BCE / FG / AD), *El meu grup* (1B, 1C, 1E, 1F, 1G, 1A, 1D) o *Global 1r d'ESO*.
   - **Protecció de dades (RGPD per a menors de 14 anys):** Identificació pública únicament amb Àlies i Avatar, sense demanar correus personals ni mostrar el nom real ni el NIA a la resta de companys.
4. **Panell del Professorat Independent (Jordi i Alfonso):**
   - **Accés individual per docent:** Cada professor té el seu usuari (`jordi` o `alfonso`) per a gestionar exclusivament els seus grups.
   - **Control d'aula independent:** Interruptors per a obrir o bloquejar cadascun dels reptes per a la **Classe BCE**, **Classe FG** o **Classe AD**.
   - **Qualificacions en viu:** Llistat amb Nom Real d'Ítaca, NIA, Àlies públic, Grup i càlcul automàtic de notes sobre 10 punts.
   - **Alta i importació massiva d'alumnat:** Formulari per a donar d'alta nous alumnes amb NIA i contrasenya alfanumèrica, o importació directa copiant i enganxant la llista d'Ítaca/Excel.
   - **Exportació a CSV:** Descàrrega directa de les notes dels teus grups per a importar a Ítaca o al teu quadern del professor (Excel).
   - **Lectura d'opinions (Repte 7):** Visualitzador de les reflexions personals de l'alumnat sobre el seu ordinador ideal i el futur.
   - **Perfil Administrador (`admin`):** Panell global per a coordinació TIC i configuració exclusiva de les credencials del núvol (Supabase).

---

## 🚀 Com provar la plataforma al teu ordinador

La plataforma està desenvolupada amb tecnologia web moderna sense dependències pesades ni compilacions complexes:

1. **Directament al navegador:**
   - Pots fer doble clic sobre el fitxer `index.html` o obrir-lo amb qualsevol navegador web modern (Chrome, Edge, Firefox, Brave).
   - Si tens l'extensió *Live Server* al VS Code, només has de fer clic amb el botó dret sobre `index.html` i triar *«Open with Live Server»*.

2. **Accés del Professorat (Icona 🔒 a la part superior dreta):**
   - **Professors disponibles:**
     - Usuari: `jordi` | Contrasenya: `ies2026` ➔ Controla les classes **BCE** (Grups 1B, 1C, 1E) i **FG** (Grups 1F, 1G).
     - Usuari: `alfonso` | Contrasenya: `ies2026` ➔ Controla la classe **AD** (Grups 1A, 1D).
     - Usuari Administrador: `admin` | Contrasenya: `ies2026` ➔ Control global de totes les classes i configuració de Supabase.

3. **Accés de l'Alumnat (Botó «Entra amb el teu NIA»):**
   - L'alumnat s'identifica amb el seu **NIA** i una **contrasenya alfanumèrica** inicial:
     - **Alumne actiu amb perfil ja configurat:**
       - NIA: `10821001` | Contrasenya: `ies1234` (Àlies: *CiberÀlex*, Classe BCE, Grup 1B). En este cas disposa també d'un botó d'**Accés Directe ⚡**.
       - NIA: `10821011` | Contrasenya: `ies1234` (Àlies: *AinaBit*, Classe FG, Grup 1F).
       - NIA: `10821021` | Contrasenya: `ies1234` (Àlies: *PixelMarc*, Classe AD, Grup 1A).
     - **Prova del flux de primer accés (Onboarding):**
       - NIA: `10821099` | Contrasenya: `ies2026` (o `ies1234`) (Alumne de prova: *Joan Ferrandis*, Grup 1B).
       - En entrar, se li demanarà triar el seu **Àlies de joc** públic i el seu **Avatar**. Una vegada guardat, ja gaudirà d'accés directe.

---

## ☁️ Connexió al Núvol (Supabase)

La plataforma funciona **100% de manera autònoma en mode local** amb memòria al navegador, però si vols sincronitzar tots els ordinadors de l'aula entre si i des de casa:

1. Crea un projecte gratuït a [Supabase.com](https://supabase.com).
2. Entra a l'apartat *SQL Editor* de Supabase i copia/apega el contingut del fitxer `supabase_schema.sql` per a crear o actualitzar les taules i polítiques de seguretat (el script és idempotent i es pot reexecutar sense errors).
3. Entra com a `admin` (Contrasenya: `ies2026`) fent clic al cadenat `🔒`.
4. Ves a la pestanya **«☁️ Núvol (Supabase)»** (només visible per a `admin`) i apega la teua *URL* i la teua *Anon Public Key*.
5. A partir d'eixe moment, totes les notes, obertures de reptes i rànquings es guardaran en temps real en el teu núvol.

---

## 🌐 Com publicar la web perquè tinguen accés l'alumnat i Alfonso

La forma oficial i recomanada per a tindre la plataforma sempre activa i actualitzada és mitjançant **GitHub Pages**:

### 🌟 Mètode Principal: GitHub Pages (URL neta i actualització en 1 clic)
Disposes d'un manual complet i visual pas a pas dissenyat per a principiants a [MANUAL_GITHUB.md](file:///c:/Users/Jordi/Desktop/JORDI/OneDrive%20-%20Conselleria%20d'Educaci%C3%B3/ANTIGRAVITY/26-27/ESO/INFORM%C3%80TICA_WEB/MANUAL_GITHUB.md).
1. Crea el teu repositori a GitHub (nom: `trdr` o `1eso`).
2. Publica la carpeta amb **GitHub Desktop** (gratuït i visual, sense terminals).
3. Activa **Settings > Pages > Branch: main**.
4. Tindràs la teua URL immediata: `https://el-teu-usuari.github.io/trdr/`. Cada vegada que es guarde un canvi, la web es refrescarà sola a internet.

### Alternativa: Dins d'Aules (Moodle de la Conselleria)
Aules permet allotjar llocs web complets si es fa amb aquest truc:
1. Comprimeix els fitxers de la web en un fitxer `.zip` (assegura't que `index.html` estiga a l'arrel del zip).
2. Al teu curs d'Aules, afegeix un recurs de tipus **Fitxer**.
3. Puja el fitxer `.zip`.
4. Fes clic sobre el fitxer `.zip` pujat i prem el botó **«Descomprimeix»**.
5. Fes clic sobre el fitxer `index.html` que ha aparegut descomprimit i tria **«Configura com a fitxer principal»**.
6. Guarda els canvis. Ara quan els alumnes facen clic a l'enllaç d'Aules s'obrirà la plataforma directament!
