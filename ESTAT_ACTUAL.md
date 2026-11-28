# Estat del Projecte i Full de Ruta

**Projecte:** Plataforma Web Educativa - *Taller de Relacions Digitals Responsables (1r ESO)*  
**Centre:** IES Benigasló (Curs 2026-2027)  
**Professors:** Jordi Daròs i Alfonso  
**Data d'actualització:** 28 de novembre de 2026 (13:35)

---

## 📌 Estat Actual de la Plataforma

1. **Repte 1 del Bloc 2 (100% completat i testat):**
   - Activitat inicial de diagnòstic (ordinadors en electrodomèstics).
   - Guia de treball pas a pas per al document de Word amb casella de verificació integrada en cada pas.
   - Targetes de suport conceptual revelades en el Pas 5 (Informàtica, Ordinador, Dispositiu Digital).
   - Test d'avaluació final bloquejat fins a completar la guia.
   - Respostes bloquejades a 1 sol intent per evitar assaig-error i generar nota numèrica oficial sobre 10.
   - Textos unificats en valencià normatiu (*guardar/guardat*).

2. **Tauler de l'Alumnat (Completat i Validat):**
   - **Targetes de repte compactes:** Mostren directament el total de punts en joc (`🏆 +75 XP`).
   - **Desglòs pedagògic a l'interior:** Dins de la vista del repte s'especifica amb claredat la distribució: `💻 25 XP Web (Qüestionari)` + `📄 50 XP Aules (Lliurament Word)`.
   - **Pestanyes sense scroll horitzontal:** Distribució en graella adaptable (`grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2`) perquè els 5 blocs siguen visibles d'un sol cop d'ull a qualsevol pantalla sense necessitat de fer scroll lateral.

3. **Sistema de Gamificació: 12 Nivells i Vitrina d'Insígnies (Validat):**
   - **Punts en joc per Repte:** 50 punts entrega Word Aules + 25 punts web per diagnòstic i qüestionari = 75 XP totals per repte.
   - **Escala de 12 Nivells (2.500 XP realistes):** Nivells 1 a 4 blindats per a protegir el progrés de l'alumnat; nivells 5 a 12 progressius.
   - **Vitrina d'Insígnies (Trofeus):**
     - S'ha eliminat el doble marc rígid interior; ara les insígnies floten amb estil trofeu neta i tenen una aura/resplendor exterior (`drop-shadow`) que ressegueix la silueta segons la seua categoria.
     - **Insígnies de Nivell / Rang:** Tractament visual exclusiu (degradat indi, etiqueta `👑 RANG N{num}`, corona d'or i visualització nítida dels punts XP requerits, resolent el problema d'`undefined`).
     - **Insígnia Destacada (Pública):** L'alumnat pot triar una insígnia per a destacar (`⭐ Destacar`). Aquesta insígnia ara és pública i visible per a tota la classe al **Rànquing**, a la **Barra Superior (Navbar)** i a la **Taula Docent**.
   - **Registre de Convivència:** 5 insígnies de penalització tractades independentment en una secció pròpia amb targeta d'Expedient Impecable.
   - **Usuari de Prova Docent:** `TesterPro` (NIA `10829999`, clau `ies1234`, 825 XP, Nivell 5), provat i validat satisfactòriament.

4. **Desplegament i Control de Versions (GitHub Desktop):**
   - Repositori configurat directament sobre la carpeta de treball real (`INFORMÀTICA_WEB`).
   - Sincronització amb GitHub Pages (`https://jordidaros.github.io/1eso/`).
   - Codi dual mantingut en paral·lel: mòduls independents a `js/components/` i `js/data/`, i versió empaquetada a `js/bundle.js` per a execució autònoma local i web.

---

## 🚀 Tasques Prioritàries Pendents (Propera Sessió)

### 1. Mur d'Accés Obligatori (*Login Gate*)
- Portada neta d'inici de sessió obligatòria (bloquejar dashboard i eines si no s'ha iniciat sessió amb NIA o credencials docents).
- Neteja de credencials i usuaris de demo.

### 2. Panell Docent de Qualificacions (3 Columnes)
- Visualitzar i editar: `Punts Aules (B1)` | `Punts Plataforma (Web)` | `Total Acumulat (XP)`.
- Selector «Previsualitzar com a alumne» (simular la vista d'un grup concret BCE, FG, AD).

### 3. Continguts: Repte 2 del Bloc 2 (Maquinari / Hardware)
- Desenvolupar el segon repte seguint l'estructura provada del Repte 1.

### 4. Bateria d'Insígnies Pendents (Aules i Nous Gràfics)
- Integrar les descripcions oficials d'Aules quan el professor tinga temps de passar-les (Tasca 4.8 de `TODO.md`).
- Dissenyar els emblemes de rang (1-12) amb motius d'ales/gemmes i les insígnies dels Blocs 4 i 5.
