# 📘 Manual Pràctic de GitHub i GitHub Pages
### Per a la Plataforma Educativa: *Taller de Relacions Digitals Responsables (1r ESO)*
**IES Benigasló • La Vall d'Uixó**

Aquest manual està pensat especialment perquè pugues tindre la teua web publicada a internet i actualitzada en menys de 5 minuts, **sense necessitat d'utilitzar terminals ni comandes complicades**.

---

## 💡 Com funciona la publicació amb GitHub?
* **El Repositori:** És com una còpia de seguretat al núvol de GitHub de la teua carpeta de projecte.
* **GitHub Pages:** És un servei gratuït de GitHub que llig la teua carpeta i la converteix automàticament en una pàgina web pública accessible per a tot el món des de qualsevol ordinador, mòbil o tauleta (ex: `https://el-teu-usuari.github.io/trdr/`).
* **Actualització automàtica:** Cada vegada que guardes canvis i prems «Push», la teua web s'actualitza a internet en menys d'un minut de manera totalment transparent.

---

## 🚀 Guia Pas a Pas amb GitHub Desktop (El Mètode Oficial més Fàcil)

> [!TIP]
> **No cal crear el repositori a la web abans!** GitHub Desktop s'encarrega de tot (crear-lo, connectar-lo i pujar-lo) des de la teua pròpia finestra en un sol clic.

### Pas 1: Instal·lar GitHub Desktop (si no el tens ja)
1. Descarrega i instal·la gratuïtament: **[desktop.github.com](https://desktop.github.com)**.
2. Inicia sessió amb el teu compte de GitHub.

### Pas 2: Afegir la teua carpeta a GitHub Desktop
1. A GitHub Desktop, ves al menú superior: **File > Add local repository...** (o `Ctrl + O`).
2. Fes clic a **Choose...** i selecciona la carpeta del projecte:
   `c:\Users\Jordi\Desktop\JORDI\OneDrive - Conselleria d'Educació\ANTIGRAVITY\26-27\ESO\INFORMÀTICA_WEB`
3. Si et mostra un missatge dient que la carpeta no és un repositori, fes clic a l'enllaç blau **«create a repository»**.
   * A **Name:** posa-li `trdr` (o `1eso`).
   * Fes clic al botó **«Create repository»**.

### Pas 3: Publicar a GitHub en 1 clic
1. Voràs que a la barra superior apareix un botó que diu **«Publish repository»**:
   * **Molt important:** Desmarca la casella que diu *"Keep this code private"* (ha de ser públic perquè GitHub Pages funcione gratuïtament).
   * Fes clic a **«Publish repository»**.
2. Tots els fitxers es pujaran automàticament al teu compte de GitHub!

---

### ⚠️ Què fer si et diu «The repository already exists on this account»?
Açò només passa si vas crear abans un repositori buit amb eixe mateix nom des de la pàgina web de GitHub. Tens dues solucions immediates:

* **Solució 1 (La més ràpida - 20 segons):** Com que el repositori de la web està buit:
  1. Entra al teu compte a [github.com](https://github.com) i obri el repositori `trdr`.
  2. Ves a **Settings** (la rodeta dentada a dalt) i baixa al final del tot (a la secció roja *Danger Zone*).
  3. Fes clic a **«Delete this repository»** i confirma.
  4. Torna a **GitHub Desktop** i prem el botó **«Publish repository»**: ara es crearà i es pujarà a la primera sense cap error!
* **Solució 2 (Canviar-li el nom a l'App):** Si vols mantindre el que vas crear a la web, a GitHub Desktop només has de canviar el nom local per `1eso` o `trdr-web` i prémer publicar.

---

### Pas 4: Activar GitHub Pages (La teua adreça pública)
Només cal fer açò una vegada:
1. Al navegador, entra al teu repositori a [github.com](https://github.com).
2. Ves a **Settings** (rodeta a dalt a la dreta) > **Pages** (menú de l'esquerra).
3. A l'apartat **Branch**: selecciona **`main`** i fes clic a **Save**.
4. En 1 minut la teua web estarà funcionant a: `https://el-teu-usuari.github.io/trdr/`

---

## 🔄 Com actualitzar la web en el futur quan fem canvis
A partir d'ara, cada vegada que afegim un nou repte o millorem qualsevol part del codi:
1. Obri **GitHub Desktop**.
2. Veuràs automàticament a l'esquerra la llista de fitxers modificats.
3. A la part inferior esquerra, escriu un resum breu (ex: *"Afegit Repte 2"*).
4. Fes clic al botó blau **«Commit to main»**.
5. Fes clic al botó superior **«Push origin»**.
6. **I ja està!** En 30-60 segons GitHub Pages haurà actualitzat la teua web viva a internet sense que tu hages de fer res més.
