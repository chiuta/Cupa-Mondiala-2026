# Simulator Cupa Mondială 2026 (neoficial)

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 8.4.1 (anterior: v8.3.7) · **Ultima actualizare:** 2026-11-22

**Stare:** stabil · **Offline:** complet (nu cere internet; toate datele, inclusiv arhiva rezultatelor reale, sunt în fișierul unic)

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Simulator fictiv al Cupei Mondiale 2026 (48 de echipe, 104 meciuri) într-un singur fișier HTML, fără server și fără cont. **Nu este afiliat FIFA și nu este un pronostic. Rezultatele simulatorului sunt inventate; tabul separat „Arhivă reală” (v8.1.0) conține rezultatele reale verificate ale turneului, etichetate clar ✅ REAL.**

**Live:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Captura de ecran](screenshot.ro.png)

## Ce este

Un joc/experiment de simulare: aplicația generează aleatoriu un turneu complet (grupe, locuri 3, 1/16, optimi, sferturi, semifinale, finala mică și finala), cu scoruri, marcatori cu minut, cartonașe, suspendări și statistici de meci. Formatul (12 grupe de 4, primele două plus cele mai bune 8 locuri 3, 32 de echipe în faza eliminatorie) și grupele urmează turneul real din 11 iunie – 19 iulie 2026; **rezultatele sunt inventate de un model simplu** (puteri subiective 1–5 pentru fiecare echipă, goluri după distribuția Poisson, seed). Turneul real s-a încheiat; nimic din aplicație nu reflectă ce s-a petrecut efectiv pe teren.

## Arhivă reală (v8.1.0)

Turneul real s-a încheiat pe 19 iulie 2026 (Spania – Argentina 1–0 după prelungiri pe MetLife Stadium; gol Ferran Torres, min. 106; Anglia – Franța 6–4 în meciul pentru locul 3). Tabul **📖 Arhivă reală** arată clasamentele reale ale grupelor (calculate din cele 72 de scoruri), de la 1/16 până la finală, data și sursele, etichetat ✅ REAL; toate celelalte taburi rămân simulare FICTIVĂ „ce-ar fi fost dacă”, iar arhiva compară campioana reală cu simularea ta curentă. Verificat pe web la 2026-10-27: scorurile și clasamentele de grupă din paginile Wikipedia „2026 FIFA World Cup Group A–L” și CBS Sports; eliminatoriile din worldcupmatchtime.com, confruntate cu Wikipedia și presa. **Grupa F se sprijină pe o singură sursă (CBS Sports) și este marcată „de verificat”.** Marcatorii, cartonașele și statisticile meciurilor reale nu sunt incluse. Textele arhivei există în română și engleză; în celelalte 6 limbi se afișează engleza (neverificat nativ).

Actualizare 8.2.0: grupa F este acum confirmată din mai multe surse (scorurile și clasamentul din patru; datele și stadioanele meciurilor din 2–3), iar cele șase meciuri ale ei arată data și stadionul. Datele/stadioanele, marcatorii și cartonașele celorlalte grupe nu sunt afișate (neconfirmate din ≥2 surse).

## Funcții

- **Turneu multiplu (v8.0.0):** în Modul Batch, rulează 10–5000 de turnee (opțional cu seed, reproductibil) și arată, pentru fiecare echipă, procentul de turnee în care atinge 1/16, optimi, sferturi, semifinale, finală și titlul, cu marja de eșantionare 95%. Folosește puterile implicite sau cele din Editor strengths. Explicit FICTIV — nu e pronostic; export CSV și copiere top 10.
Verificate în cod și în browser (Chromium headless):
- Simulare completă într-un click (buton „Rulează” sau tasta R), cu seed afișat; „Replay” din istoric reface aceeași simulare (același seed și aceleași puteri).
- „Forțează”: alegi o echipă care câștigă obligatoriu turneul simulat (primește un bonus de putere, iar rezultatele eliminatorii îi sunt aranjate). Este un scenariu „ce-ar fi dacă”, fără valoare statistică.
- Rezumat al simulării curente (campioană, finalistă, locul 3, golgheter) în bannerul din „Grupe” și „Finale”, cu butonul „📋 Copiază rezumatul”: copiază un text simplu care precizează că simularea este fictivă (adresa paginii se adaugă doar când pagina e servită prin http/https).
- Grupe cu clasamente și departajare (puncte, meciuri directe, golaveraj, goluri, fair-play din cartonașele simulate, apoi tragere la sorți cu seed), clasamentul locurilor 3, tablou eliminatoriu cu numerotarea oficială a meciurilor (M73–M104) și diagramă SVG.
- Alocarea locurilor 3 în 1/16 după tabelul cu 495 de combinații (Anexa C a regulamentului), transcris din surse publice (vezi „Limite”).
- Marcatori cu minut (inclusiv prelungiri, penalty, lovitură liberă, autogol), cartonașe galbene/roșii, suspendări (2 galbene = 1 meci; roșu = 1 meci; galbenele se șterg după grupe și după sferturi), clasament golgheteri.
- Probabilități afișate la meciurile eliminatorii: calculate din același model Poisson folosit de simulare (nu sunt pronosticuri).
- Istoric (maxim 50 de simulări, în browser) cu filtrare, etichete, comparare 2–4 simulări, statistici agregate, statistici per echipă și cap-în-cap, statistici pe stadioane.
- Batch: 50 / 200 / 500 / 1000 simulări; arată frecvențele modelului (nu probabilități reale ale turneului).
- Editor de puteri (1–5 pentru fiecare echipă) cu preseturi și preseturi proprii salvate local.
- Export / import JSON al istoricului; link de partajare `#s=…` (simularea comprimată în adresă).
- Ore de meci în ET și în ora României (ET + 7 ore), mod compact, realizări, tipărire, scurtături de tastatură (se pot dezactiva din ghid).

## Manual de utilizare

1. Deschide pagina; la prima încărcare se generează automat o simulare.
2. Apasă „🎲 Rulează” (sau R) pentru una nouă; opțional alege mai întâi o echipă la „Forțează”.
3. Parcurge fazele din bara de file: Grupe, Loc 3, R32, Optimi, Sferturi, Semi., Finale.
4. În „Istoric” poți vedea, reface (Replay), eticheta, partaja (🔗 Share), compara sau șterge simulările.
5. În „Batch” alege numărul de simulări și citește frecvențele rezultatelor.
6. „🎚️ Strengths” deschide editorul de puteri; modificările afectează simulările viitoare.
7. „⬇️ Export” salvează istoricul într-un fișier JSON; „⬆️ Import” îl reîncarcă.
8. Tasta „?” deschide ghidul cu scurtăturile; Esc închide ferestrele.

## Confidențialitate și rețea

- Nu există cereri de rețea: nu am găsit `fetch`, XHR, WebSocket, scripturi, fonturi, imagini sau iframe-uri externe în cod. Pagina conține o politică CSP (`connect-src 'none'`, `default-src 'none'`) care le blochează; singurul URL din fișier este spațiul de nume SVG, care nu este accesat.
- Gazde externe contactate: **niciuna**. Nu există telemetrie, cont sau cookie-uri.
- Stocare locală (`localStorage`, chei cu prefixul `cupa-mondiala-2026.`): istoricul simulărilor, puterile personalizate și presetările, taburile vizitate, modul compact, setarea scurtăturilor și câteva marcaje pentru realizări. Dacă `localStorage` este blocat (de exemplu mod privat), aplicația funcționează, iar istoricul rămâne doar în sesiune. Dacă spațiul se umple, cele mai vechi simulări sunt eliminate și ești anunțat.
- Atenție: pe GitHub Pages toate paginile `chiuta.github.io/...` împart același `localStorage` (aceeași origine); cheile acestei aplicații sunt prefixate, dar alte pagini de pe același domeniu le-ar putea citi sau modifica.
- Link-urile `#s=…` și fișierele JSON importate sunt tratate ca date nesigure: dimensiuni limitate (inclusiv după decompresie), JSON validat strict, câmpuri reconstruite din valori permise și afișate ca text (protecție împotriva XSS, a „zip bomb” și a poluării prototipului). Un link primit îți cere confirmarea înainte de import.
- Nu cere permisiuni ale browserului (cameră, locație, notificări etc.). Partajarea prin link folosește clipboardul doar la acțiunea ta.
- Aplicația nu este PWA instalabilă: nu are service worker; funcționează offline doar dacă salvezi fișierul sau browserul îl ține în cache.

## Limite și avertismente

- **Simulare fictivă.** Scorurile, golurile, cartonașele și statisticile sunt aleatorii. Nu sunt rezultatele reale ale turneului și nu sunt pronosticuri. Valorile din „Batch” reflectă puterile subiective alese, nu probabilități reale.
- **Jucători reali.** Numele de jucători sunt folosite doar ca etichete; golurile, cartonașele și suspendările atribuite lor sunt inventate. Loturile din aplicație nu sunt cele oficiale și nu au fost verificate.
- **Model simplificat.** De la v7.4 media de goluri a modelului este ≈2,7 pe meci (măsurată pe 300 de simulări: 2,69, inclusiv prelungirile; în turneele mondiale recente ≈2,6–2,8); înainte era ≈3,7. Simulările vechi rămân marcate în aplicație și „Replay” le reproduce exact cu modelul lor. Nu există accidentări, formă sau loturi reale; penalty-urile, loviturile libere, autogolurile și prelungirile au procente fixe.
- **Calendar.** Grupele corespund tragerii la sorți reale (verificate pe pagina Wikipedia a turneului). Datele, stadioanele și orele (ET) provin din calendare publice terțe (unul singur pentru grupe, altul pentru 1/16, altul pentru optimi–finală); orele de la optimi încolo sunt cele din versiunea inițială a aplicației și nu au fost confirmate independent. Pot exista erori.
- **Locuri 3 (Anexa C).** Tabelul de 495 de combinații a fost transcris din Wikipedia (inclusiv o oglindă a ei) și validat automat: completitudine, grupele eligibile pentru fiecare meci, concordanță cu cazul real documentat (rândul 67). Nu a fost comparat rând cu rând cu PDF-ul oficial FIFA.
- **Departajare.** Pentru egalitate totală se trage la sorți cu seed-ul simulării; clasamentul FIFA nu este folosit.
- **Seed.** Generatorul mulberry32 are seed pe 32 de biți: reproductibil, dar nu criptografic. Replay-ul identic presupune același motor; simulările create cu versiuni anterioare (marcate în aplicație) au folosit un tablou eliminatoriu aproximat și nu se reproduc exact.
- Neafiliat FIFA; „FIFA”, „World Cup” și numele echipelor, stadioanelor și jucătorilor aparțin proprietarilor lor și sunt folosite doar descriptiv.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser; nu are nevoie de server sau de internet. Link-urile de partajare folosesc adresa fișierului deschis (pe `file://` pot fi lungi și neutilizabile în alte browsere).

## Licență

Apache-2.0 — vezi fișierul `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

Un simulator neoficial și fictiv al formatului Cupei Mondiale FIFA 2026 (48 de echipe, 104 meciuri) într-un singur fișier HTML offline. Toate scorurile, marcatorii, cartonașele și statisticile sunt rezultatul aleatoriu al unui model Poisson simplu cu forțe subiective ale echipelor; nu sunt rezultate reale sau predicții, iar numele jucătorilor sunt simple etichete. Sunt implementate departajările din grupe, tabloul oficial al fazei eliminatorii și alocarea locurilor trei (tabelul din Anexa C, transcris din surse publice); importurile și linkurile partajate sunt validate strict. Fără cereri de rețea, fără telemetrie; datele rămân în localStorage. Fără legătură cu FIFA.

## Istoric / Changelog

### 7.6.6 — 2026-10-23

- Accesibilitate: butonul „Copiază rezumatul” nu mai are aria-label diferit de textul vizibil (WCAG 2.5.3, eticheta în nume) în limbile non-române; explicația rămâne ca title; hash CSP recalculat.

### 7.6.5 — 2026-10-23
- Cheile de stocare au acum prefixul aplicației (`cupa-mondiala-2026.*`); datele existente (istoricul, puterile, presetările, limba, setările) se migrează automat la pornire, iar copiile vechi `.fff.json` se pot importa în continuare.
- fff-kit 1.2.0: stocare fără prefix remediată
- Dialogurile native alert/confirm/prompt au fost înlocuite cu dialoguri FFF.dialog accesibile și traduse (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 7.6.1 — 2026-10-22
- Accesibilitate și mobil: dialogurile blocante ale browserului (alert, confirmare, cerere de text) sunt înlocuite cu notificări neblocante și dialoguri modale traduse (8 limbi), inclusiv rezerva de copiere pentru rezumat și linkul de partajare.
- Mobil: textul are cel puțin 12 px pe ecrane înguste, iar rezumatul notei de ficțiune are o țintă tactilă mai mare.
- Eticheta tehnică listează acum cele 8 limbi ale interfeței (opțiuni statice în selectorul de limbă).

### 7.5.0 — 2026-10-14
- Copie de rezervă și etichetare date (fff-kit).

### 12 octombrie 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026 (v7.4)
- Modelul de goluri a fost recalibrat: intensitățile Poisson sunt scalate cu 0,72, de la ≈3,7 la ≈2,7 goluri/meci (probabilitățile afișate folosesc aceeași scalare).
- Fiecare simulare are acum câmpul `gm` (model de goluri); cele create înainte (`gm` lipsă) se afișează cu o notă și „Replay” le reproduce identic cu modelul vechi (verificat: același seed, aceleași scoruri ca în v7.3). Exportul/importul păstrează `gm`.

### 11 octombrie 2026 (v7.3)
- Rezumat copiabil al simulării (campioană, finalistă, locul 3, golgheter) în bannerele „Grupe” și „Finale”.
- CSP: `script-src` pe hash SHA-256, fără `'unsafe-inline'`.

### 11 octombrie 2026 (v7.2)
- Bara de avertisment și panoul de comenzi sunt acum repere (`section` cu nume): axe 0 încălcări, inclusiv `region`.
- Lista „Forțează” este grupată pe grupe (A–L) în loc de un bloc plat de 48 de intrări; fără prefixul „⚡” repetat.
- Pe ecrane ≤520 px antetul și avertismentul sunt mai compacte, iar panoul de comenzi este un singur rând derulabil orizontal (ocupă mult mai puțin din ecran).
- Diagrama tabloului eliminatoriu este focalizabilă de la tastatură; versiune v7.2.
