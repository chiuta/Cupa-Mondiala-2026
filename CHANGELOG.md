# Jurnal de modificări — Simulator Cupa Mondială 2026

## Neversionat — 2026-12 (îmbunătățiri)

- Accesibilitate: suport pentru culori forțate (Windows High Contrast) — fila activă și barele de progres folosesc `Highlight`, iar clasamentul distinge calificările prin stilul liniei (continuă/dublă/punctată/întreruptă), nu doar prin culoare; animațiile de faze și ferestre se opresc la «reduce motion».
- Teste: `tests/forced-colors.test.mjs`.

## 8.4.5 — 2026-12-13

- SEO: `canonical`, Open Graph, Twitter Card, JSON-LD `WebApplication`, `robots.txt` și `sitemap.xml`.

## 8.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 8.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 8.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 8.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 8.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 8.3.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 8.3.1 — 2026-11-03

- Corectat (accesibilitate): bannerul arhivei era în afara oricărui reper (axe: `region`, 4 scenarii); acum are rolul `region` și etichetă. axe: 0 violări.

## 8.3.0 — 2026-11-03 (mod arhivă)

Anterior: v8.2.0. Etapa 6 a planului „fără frontiere” (arhivarea Cupei Mondiale după eveniment).

- Nou: **mod „arhivă”**. Din 20 iulie 2026 (finala reală a fost pe 19 iulie) pagina se deschide pe tabul „📖 Arhivă reală” (rezultatele reale, din datele deja existente în pagină; nu s-a inventat nimic). Un banner („Turneul s-a încheiat pe 19 iulie 2026: se afișează arhiva”) are butoanele „Deschide simulatorul” / „Înapoi la arhivă”; alegerea se memorează local, iar `?mode=sim` forțează simulatorul. Înainte de 20 iulie 2026 comportamentul e cel vechi (simulatorul). Decizia se ia după data dispozitivului.
- Bannerul e tradus în cele 8 limbi (ro, en, fr, it, es, pt, de, hu).
- Teste: `tests/arhiva-mod.test.mjs` (17 verificări: dată înainte/după, comutare, memorare, 8 limbi, 0 cereri de rețea, 0 erori); `arhiva` (44) și `a11y-label` (24) trec.

## 8.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 8.2.0 — 2026-10-27

Anterior: v8.1.0. Recenzie 2 (2026-10-27).

- Grupa F din tabul „Arhivă reală” nu mai este „de verificat”: cele 6 scoruri (Țările de Jos 2–2 Japonia, Suedia 5–1 Tunisia, Țările de Jos 5–1 Suedia, Tunisia 0–4 Japonia, Japonia 1–1 Suedia, Tunisia 1–3 Țările de Jos) și clasamentul final sunt confirmate de patru surse (Wikipedia, CBS Sports, foot-africa.com, martincid.com).
- Grupa F: se afișează data (14, 14, 20, 21, 25, 25 iunie) și stadionul fiecărui meci (Dallas – AT&T Stadium; Monterrey – Estadio BBVA; Houston – NRG Stadium; Kansas City – Arrowhead Stadium), confirmate din ≥2 surse (date: Wikipedia, martincid.com, wego.com; stadioane: martincid.com, wego.com).
- Textul „Surse și verificare” (RO/EN) actualizat; testul `arhiva` actualizat (grupa F confirmată + date/stadioane).

Rămâne de verificat / nu s-a implementat:
- Datele și stadioanele meciurilor din grupele A–E și G–L: neconfirmate din ≥2 surse accesibile, deci nu sunt afișate.
- Marcatori, cartonașe, statistici: neconfirmate de ≥2 surse pentru cele 72 de meciuri, deci omise.
- Eliminatoriile 1/16–semifinale: aceeași stare ca în 8.1.0 (agregator confruntat parțial cu Wikipedia).

## 8.1.0 — 2026-10-27

Anterior: v8.0.0. Recenzie 2026-10-27.

- Nou: tabul **📖 Arhivă reală** cu rezultatele REALE ale turneului încheiat pe 19 iulie 2026: 12 clasamente de grupă (calculate din cele 72 de scoruri, ordinea oficială), 1/16, optimi, sferturi, semifinale, locul 3 și finala (Spania – Argentina 1–0 după prelungiri). Etichetat ✅ REAL, cu data verificării (2026-10-27) și sursele în pagină; echipe calificate marcate (primele două / cele mai bune 8 locuri 3).
- Simulatorul „ce-ar fi fost dacă” rămâne neschimbat; avertismentul din pagină spune acum explicit că doar tabul „Arhivă reală” conține rezultate reale, iar arhiva compară campioana reală cu simularea curentă (etichetat REAL vs. FICTIV).
- Stare: stabil; Offline: complet (README EN/RO, `app.json`, `fff-info`).
- Teste: `tests/arhiva.test.mjs` (43 de verificări: clasamentele calculate = totalurile oficiale, 32 de echipe în 1/16, nume traduse, 8 limbi, 0 cereri de rețea). `a11y-label` trece (24/24); `turneu-multiplu` eșuează la pasul axe (axe-core absent din mediu), la fel ca înainte de modificare.
- Hash-urile CSP recalculate; versiunea aliniată (`app.json`, `fff-info`, `sw.js`, subsol).

Nu s-a implementat / de verificat:
- Grupa F: o singură sursă (CBS Sports; pagina Wikipedia nu a fost accesibilă) — marcată „de verificat” în aplicație.
- Marcatori, cartonașe, stadioane și statistici ale meciurilor reale: nu au fost verificate, deci nu sunt incluse.
- Datele meciurilor de grupă reale nu sunt afișate (nu toate au putut fi verificate).
- Textele arhivei sunt în română și engleză; celelalte 6 limbi folosesc engleza (traducere nativă neverificată). README-urile FR/IT/ES/PT/DE/HU nu au fost actualizate.
