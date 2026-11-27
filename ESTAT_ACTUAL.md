# Estat del Projecte i Full de Ruta per a Demà

**Projecte:** Plataforma Web Educativa - *Taller de Relacions Digitals Responsables (1r ESO)*  
**Centre:** IES Benigasló (Curs 2026-2027)  
**Professors:** Jordi Daròs i Alfonso  
**Data d'actualització:** 27 de novembre de 2026 (23:55)

---

## 📌 Estat Actual de la Plataforma

1. **Repte 1 del Bloc 2 (100% completat i testat):**
   - Activitat inicial de diagnòstic (ordinadors en electrodomèstics).
   - Guia de treball pas a pas per al document de Word amb casella de verificació integrada en cada pas.
   - Targetes de suport conceptual revelades en el Pas 5 (Informàtica, Ordinador, Dispositiu Digital).
   - Test d'avaluació final bloquejat fins a completar la guia.
   - Respostes bloquejades a 1 sol intent per evitar assaig-error i generar nota numèrica oficial sobre 10.
   - Textos unificats en valencià normatiu (*guardar/guardat*).

2. **Desplegament i Control de Versions (GitHub Desktop):**
   - Repositori configurat directament sobre la carpeta de treball real (`INFORMÀTICA_WEB`).
   - Sincronització amb GitHub Pages (`https://jordidaros.github.io/1eso/`).
   - Flux de publicació establert en 2 clics (*Commit to main* ➔ *Push origin*).

3. **Arquitectura Tècnica:**
   - Codi empaquetat a `js/bundle.js` compatible amb execució autònoma sense servidors ni problemes de CORS.
   - Client Supabase amb gestió dual (núvol + fallback local automàtic a `localStorage`).

---

## 🚀 Tasques Prioritàries per a Demà

### 1. Revisió de la Base de Dades Supabase
- **Objectiu:** Assegurar que la base de dades en producció té exactament les 6 taules necessàries:
  - `classes`: BCE, FG, AD.
  - `grups`: 1B, 1C, 1E, 1F, 1G, 1A, 1D.
  - `alumnes`: camps per a nom real, NIA, contrasenya, àlies, avatar, punts totals i `punts_aules`.
  - `configuracio_aula`: control d'obertura de reptes per classe.
  - `progres_reptes`: guardat de notes sobre 10 i respostes en format JSONB amb protecció de duplicats (`onConflict: alumne_id, repte_id`).
  - `mecanografia_records`: rànquing i mètriques per lliçó.
- **Acció:** Executar la línia per a afegir `punts_aules` si cal i comprovar els permisos RLS públics controlats.

### 2. Canviar i Netejar Dades d'Accés
- **Objectiu:** Preparar la plataforma per a l'entrada real de l'alumnat.
- **Accions:**
  - Eliminar tots els botons ràpids de demo del modal d'accés docent (`btn-quick-teacher`).
  - Eliminar textos i usuaris predefinits (`jordi`, `alfonso`, contrasenyes visibles `ies2026`).
  - Configurar les contrasenyes reals i privades que trie el professorat per a `jordi`, `alfonso` i `admin`.

### 3. Mur d'Accés Obligatori (Autenticació Prèvia)
- **Objectiu:** Si no s'ha introduït el NIA de l'alumne o l'usuari/contrasenya de Professor o Admin, **no mostrar cap contingut**.
- **Acció:**
  - Crear una pantalla d'inici de sessió neta i professional com a portada obligatòria.
  - Bloquejar la renderització del Dashboard, rànquings, mecanografia i reptes si no hi ha una sessió vàlida iniciada.

### 4. Gestió Integral de Punts: Aules vs Plataforma
- **Objectiu:** Visualitzar, diferenciar i editar els punts aconseguits a Aules (Bloc 1) i els aconseguits a la web (Bloc 2 en endavant).
- **Accions:**
  - **Panell Docent (Admin):**
    - Taula amb 3 columnes clares: **Punts Aules (B1)** | **Punts Plataforma (Web)** | **Total Acumulat**.
    - Botó/formulari per a editar directament els punts d'Aules d'un alumne o importar-los.
    - Comptador o eina d'exportació que indique quants punts cal sumar a Aules a partir de les activitats fetes a la web.
  - **Panell de l'Alumne:**
    - Targeta clara al seu perfil que desglosse el seu Total XP: punts del Bloc 1 (Aules) + punts de la Plataforma Web.

---

## 📅 Següent Pas en Continguts:
- Desenvolupar el **Repte 2 (Maquinari / Hardware)** seguint l'estructura validada del Repte 1 (diagnòstic inicial + passos Word amb verificador + conceptes teòrics + test d'avaluació oficial).
