# Simulatori e Lumiaki Kupa 2026 (na oficialo)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 8.4.1 (angluni: v8.3.7) · **Palutni nevipen:** 22 novembri 2026

**Statuso:** stabilo · **Offline:** sasto (na trebul rjeti; sa e datende, laće e arhiva e čačune rezultatenđi, si andi jekh file)

Čhiba e interfeţosko: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh xoxavno simulatori e Lumiaki Kupa e 2026 beršesko (48 ekipe, 104 meča) andi jekh HTML file, bi serverosko thaj bi konto. **Naj phandlo e FIFA-sa thaj naj prognoza. E rezultatura e simulatoresće si xoxade; i avgi tab “Čačuno arhivo” (v8.1.0) del e verificime čačune rezultatura e turniresće, vareso sikavde ✅ ČAČUNO.**

**Aplikaţia sar trajil:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Fotografia e ekranosi](screenshot.en.png)

## So si

Jekh simulaţiako xelipen/eksperimento: i aplikaţia kerel pe bi gndosko jekh sasto turniri (grupe, e trinde thana, o 1/16 e finalosko, o 1/8 e finalosko, e štarfinale, e semifinale, o meči pala o trito than thaj o finalo), le golenca, le golcarenca le minutosa, le kartonenca, le zlogenca thaj e statistika e mečenđi. O formati (12 grupe e 4 ekipenđe, e anglune duj thaj e 8 maj šukar trinde-thanutne, 32 ekipe andi eliminaţiaki faza) thaj e grupe džan palal o čačuno turniri andar 11 junio – 19 julio 2026; **e rezultatura si xoxade jekha simple modelosa** (subjektivo zor 1–5 vaś sako ekipa, gola pala o Poisson-iko šoripen, jekh seme). O čačuno turniri agorisardja; ništi andi aplikaţia na sikavel so čače ćhingjilo pe maydano.

## Čačuno arhivo (v8.1.0)

O čačuno turniri agorisardja 19 julioste 2026 (i Spania mudardja i Argentina 1–0 palal o užiripen ando stadioni MetLife; Ferran Torres, 106'; i Anglia mudardja i Franca 6–4 ando meči pala o trito than). I tab **📖 Čačuno arhivo** sikavel e čačune tabele e grupenđe (kalkulime andar e 72 rezultatura e grupenđe), e čačune mečura andar o 1/16 dži ko finalo, i data thaj e izvora, sikavde ✅ ČAČUNO; sa e aver tabi ačhon jekh XOXAVNO “so te...” simulaţia, thaj o arhivo thodel paše o čačuno šampioni e tutări akanutni simulaţiasa. Verificimo ando web 2026-10-27: e rezultatura thaj e tabele e grupenđe andar e Wikipedia-ke patrina “2026 FIFA World Cup Group A–L” thaj andar CBS Sports; e rezultatura e eliminaţiaki faza andar worldcupmatchtime.com, kontrolime pašo Wikipedia thaj pašo presa. **I grupa F ačhel pe jekh izvor (CBS Sports) thaj si markirimi “te verificinel pe”.** E golcarea, e kartonura thaj e statistika e čačune turniresće naj ande. E ćhibakere lila e arhivosko si pe romanikani thaj anglikani čhib; e aver 6 čhiba sikavena o anglikano lil (na verificime e nativne vorbitorenca).

Nevipen 8.3.0: **arhivosko modo** — andar 20 julio 2026 (o čačuno finalo sas 19 julio) i patrin putrel pe tab “Čačuno arhivo” (čačune rezultatura); jekh baneri del “Putar o simulatori” thaj “Boldel ando arhivo”, o alosaripen na bistrel pe, thaj `?mode=sim` mučhel o simulatori. Ništi rezultato na xoxavel pe: o arhivo ćinavel e datenđe save si dodivesa andi patrin.

Nevipen 8.2.0: i grupa F si akana ažutimi andar maj but izvora (e rezultatura thaj i agoruni tabela andar štar; e datumura e mečenđe thaj e stadionura andar 2–3), thaj lakere šov mečura sikavena data thaj stadioni. E datumura/stadionura, e golcarea thaj e kartonura e avere grupenđe tek na sikavena pe (na ažutime andar 2+ izvora).

## Šajipena

- **But turniri (v8.0.0):** ando Batch modo, kheravăs 10–5000 turniri (opţionalo seme so šaj te irinel pe) thaj dikh vaś sako ekipa o procento e turnirenđo kaj ekipa ašal ko 1/16, 1/8, štarfinale, semifinale, finalo thaj titlo, le 95% marža e semnarimaski. Ćinavel e implicite valorile vaj e valorile andar o Editori e zorengo. Phenel angle kaj si XOXAVNO — naj prognoza; CSV eksporto thaj kopiripen e anglune 10.
Verificimo andi koda thaj ando brauzeri (headless Chromium):
- Sasti simulaţia jekhe klikosa (buton “Kher” vaj taśta R), le seme sikavdo; “Irin” andar i istoria kerel pale i ista simulaţia (o ista seme thaj o ista zor).
- “Mučh”: alosares jekh ekipa save si te jitinel o simulime turniri (ladel zoraleskero bonuso, thaj lakere eliminaţiake rezultatura si ladime). Si jekh scenario “so te...”, bi statistikano valore.
- Rezumato e akanutne simulaţiako (šampioni, o dujto, o trito, o maj šukar golcaris) ando baneri e “Grupenđo” thaj e “Finaleno”, le butonosa “📋 Kopiri o rezumato”: kopirinel jekh simplo teksto kaj phenel kaj i simulaţia si xoxavni (i adresa e patrinjako si čhivdi numai kana i patrin si dini pe http/https).
- Grupe e tabelenca thaj e regulenca vaś o ačhipen jekhe (punkturi, jekh-jekhesa, diferenţa e golenđi, gola, fair play andar e simulime kartonura, pale o ćhivipen e bijanosko le semesa), o ranki e trinde-thanutnenđo, o eliminaţiako sistemo le oficialo numerotaţiasa e mečenđo (M73–M104) thaj jekh SVG diagrama.
- O diblipen e trinde-thanutnenđo ando 1/16 pala i tabela e 495 kombinaţienđi (Anexa C e regulamentosi), ladini andar publike izvora (dikh “Limiti”).
- E golcarea le minutosa (le užiripnasa, penalti, slobodno kik, autogolo), e pilune/lale kartonura, e zlogi (2 pilune = 1 meči; lalo = 1 meči; e pilune si tršinde pala e grupe thaj pala e štarfinale), ranki e golcarenđo.
- E šansi sikavde vaś e eliminaţiake mečura: kalkulime andar o ista Poisson-iko model so ćinavel i simulaţia (naj prognoze).
- Istoria (maxim 50 simulaţie, ando brauzeri) le filtrosa, le etiketenca, thodipen paše 2–4 simulaţiengo, agregato statistika, statistika pala sako ekipa thaj e jekh-pe-jekh mečengi, statistika pala sako stadioni.
- Batch: 50 / 200 / 500 / 1000 simulaţie; sikavel e frekvenţe e modelosko (na e šansi e čačune turniresće).
- Editori e zorengo (1–5 vaś sako ekipa) le preseturenca thaj personalizime preseturenca arakhle lokal.
- JSON eksporto / importo e istoriako; linko vaś o rodipen `#s=…` (i simulaţia stisnimi andi adresa).
- E ori e mečenđe ando ET thaj ando romano ori (ET + 7 ori), kompakto modo, rezultatura, printaripen, shortcut-e e klaviaturako (šaj te phandel pe andar o ghid).

## Sar te ćinavel pe

1. Putar i patrin; kana ladel pe dujto drom, jekh simulaţia kerel pe korkori.
2. Dab “🎲 Kher” (vaj R) vaś nevi; opţionalo, angle alos jekh ekipa tel “Mučh”.
3. Phir pal e etapi andi tab-bara: Grupe, 3 thana, R32, 1/8, Štarfinale, Semifinale, Finale.
4. Ando “Istoria” šaj dikhes, kerdes pale (Irin), thodes etiketa, rodes (🔗 Del), thodes paše vaj čhines e simulaţie.
5. Ando “Batch” alos e numra e simulaţiengo thaj genav e frekvenţe e rezultatenđe.
6. “🎚️ Zor” putrel o editori e zorengo; e paluvipena žutin e avutne simulaţie.
7. “⬇️ Eksporto” arakhel i istoria andi JSON file; “⬆️ Importo” ladel la palpale.
8. O taśta “?” putrel o ghid le shortcut-enca; Esc phandel e fereste.

## Privatnosti thaj rjeti

- Naj rjetake rodipena: ande koda na arakhlem avrutne `fetch`, XHR, WebSocket, skripte, fontura, fotografie vaj iframe. I patrin si la jekh CSP politika (`connect-src 'none'`, `default-src 'none'`) so phandel len; o korkoro URL andi file si o SVG namespace, so na žal ke leste.
- Avrutne hosturi save si kontaktime: **ništi**. Naj telemetria, konto vaj cookie.
- Lokalno arakhipen (`localStorage`, ključa le prefikso `cupa-mondiala-2026.`): i istoria e simulaţiengi, e personalizime zora thaj preseturi, e tab so sas dikhle, o kompakto modo, o setingo e shortcut-enđo thaj ka dujtrin markeri e rezultatenđo. Te si phandlo o `localStorage` (sar ando privato modo), i aplikaţia kerel buti, thaj i istoria ačhel numai andi sesia. Te pherdjol o than, e maj purane simulaţie si tršinde thaj tu san informime.
- Phenipen: ko GitHub Pages sa e patrina `chiuta.github.io/...` bešen ando ista `localStorage` (ista origina); e ključa kale aplikaţiako si le prefikso, ama e aver patrina andar o ista domeniu šaj genen len vaj paluven len.
- E linkuri `#s=…` thaj e importime JSON file si dine sar na-pačarde date: limitime kobor baro, striktno verificime JSON, e phake kerde pale andar e alaudne valorile thaj sikavde sar teksto (arakhipen anglal XSS, “zip bomb” thaj prototype pollution). Jekh linko so alosardjol rodel ćiro pačaipen angle o importo.
- Na rodel permisie e brauzerosko (kamera, than, sikavipena i.a.). O rodipen e linkoskoro ćinavel o clipboard numai ćire kerdimasa.
- I aplikaţia naj instalabilo PWA: naj la service worker; kerel buti offline numai te arakhes i file vaj o brauzeri arakhel la ando keš.

## Limiti thaj dopaćipena

- **Xoxavni simulaţia.** E rezultatura, e gola, e kartonura thaj e statistika si kisualo. Naj e čačune rezultatura e turniresće thaj naj prognoze. E valorile ando “Batch” sikavena o alosarde subjektivo zor, na čačune šansi.
- **Čačune xeladne.** E nava e xeladnenđe ćinavena pe numai sar etiketi; e gola, e kartonura thaj e zlogi so si dine len si xoxade. E ekipe andi aplikaţia naj oficialo thaj naj verificime.
- **Simplificimo model.** Andar v7.4 o medio e modelosko si ≈2,7 gola vaś sako meči (merime pe 300 simulaţie: 2,69, le užiripnasa; ande peršune Lumiake Kupe ≈2,6–2,8); angle sas ≈3,7. E purane simulaţie ačhon markirime andi aplikaţia thaj “Irin” kerel len tamam pale lengere korkore modelosa. Naj ranime, forma vaj čačune ekipe; e penalturi, e slobodna kikura, e autogolura thaj o užiripen si le fiksno procentura.
- **Kalendari.** E grupe džan pala i čačuni žrebia (verificimo pe Wikipedia-ki patrin e turniresci). E datumura, e stadionura thaj e ori (ET) avena andar e kalendara publike e trito rigaskere (jekh vaś e grupe, aver vaś o 1/16, aver vaś o 1/8 dži ko finalo); e ori andar o 1/8 angle si kala andar i angluni versia e aplikaţiako thaj naj verificime korkori. Šaj si zmaike.
- **E trinde thana (Anexa C).** I tabela e 495 kombinaţienđi sas ladini andar Wikipedia (le oglinda lakera) thaj verificimi automatikano: sasti, e grupe save šaj vaś sako meči, ćaćimo e dokumentimone čačune kazosa (riga 67). Naj thodi rig-pe-rig paše o oficialo FIFA PDF.
- **Ačhipen jekhe.** Kana si sasto jekhipen, ćhivel pe bijano le semesa e simulaţiako; o ranki e FIFA-ko na ćinavel pe.
- **Seme.** O generatori mulberry32 si le 32-bito seme: šaj te kerel pe pale, ama naj kriptografiko. Jekh ista irimen cirdel o ista motori; e simulaţie kerde le maj purane versienca (markirime andi aplikaţia) ćindine jekh aproksimativo eliminaţiako sistemo thaj na kerel pe tamam pale.
- Naj phandlo e FIFA-sa; “FIFA”, “World Cup” thaj e nava e ekipenđe, e stadionenđe thaj e xeladnenđe si e lengere ćhandenđe thaj ćinavena pe numai sar sikavipen.

## Kheraripen lokal / offline

Ladin o `index.html` thaj putar les ando brauzeri; na trebul server vaj internet. E linkuri vaś o rodipen ćinavena i adresa e putardi file (pe `file://` šaj si lungo thaj na šaj te ćinavel pe ando aver brauzerura).

## Licenţa

MIT — dikh i file `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Jekh na oficialo, xoxavno simulatori e formatosko e FIFA Lumiaki Kupa 2026 (48 ekipe, 104 meča) andi jekh offline HTML file. Sa e rezultatura, e golcarea, e kartonura thaj e statistika si kisualo anglal andar jekh simplo Poisson-iko model le subjektivo zorenca e ekipenđe; naj čačune rezultatura vaj prognoze, thaj e nava e xeladnenđe si numai etiketi. E regulile vaś o ačhipen jekhe ando grupe, o oficialo eliminaţiako sistemo thaj o diblipen e trinde-thanutnenđo (tabela Anexa C, ladini andar publike izvora) si kerde; e importura thaj e linkuri so rodena pe si striktno verificime. Naj rjetake rodipena, naj telemetria; e date ačhon ando localStorage. Naj phandlo e FIFA-sa.

## Istoria / Lil e paluvipenđo

### 7.6.6 — 2026-10-23

- Accessibility: o buton “Kopiri o rezumato” naj maj la aria-label so si aver katar o teksto so dikhel pe (WCAG 2.5.3 etiketa andi nav) ando čhiba avere sar i romanikani; o dikhipen ačhel sar title; o CSP hash si kalkulime pale.

### 7.6.5 — 2026-10-23
- E ključa e arakhipnaske akana si le prefikso e aplikaţiako (`cupa-mondiala-2026.*`); e date so si (istoria, zora, preseturi, čhib, setingura) si anaime korkori ke start, thaj e purane kopie `.fff.json` šaj tek te importil pe.
- fff-kit 1.2.0: unprefixed-storage lačhardo
- Nativo alert/confirm/prompt si paluvde le accessible, ćhibakere FFF.dialog dialogurenca (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: touch targets thaj minimumo baripen e tekstosko; touch targets/teksto lačhardo

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteraţie, arakhipen anglal clickjacking

### 7.6.1 — 2026-10-22
- Accessibility thaj mobil: e phandle brauzerosko dialoguri (alerte, pačaipena, teksto-rodipena) si paluvde le na-phandle sikavipenca thaj le ćhibakere modalo dialogurenca (8 čhiba), le clipboard fallback vaś o rezumato thaj o linko vaś o rodipen.
- Mobil: o teksto si minimum 12 px pe cikne ekrane thaj o touch target e rezumatosko e xoxavne-sikavipnaske si maj baro.
- O technico etiketa akana lel e 8 čhiba e interfeţosko (statiko opţie ando alosaripen e čhibako).

### 7.5.0 — 2026-10-14
- Backup thaj etiketaripen e datenđo (fff-kit).

### 12 oktombri 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: i versia thaj i data e palutne nevipnaski si sikavdi andi aplikaţia

### 11 oktombri 2026 (v7.4)
- O model e golengo sas kalibrimo pale: e Poisson-ike intenzitete si skalime 0,72, andar ≈3,7 pe ≈2,7 gola/meči (e sikavde šansi ćinavena i ista skalaripen).
- Sako simulaţia si akana le fildo `gm` (model e golengo); e kerde maj anglal (`gm` naj) si sikavde nota, thaj “Irin” kerel len pale bi paluvipen le purane modelosa (verificimo: ista seme, ista rezultatura sar ando v7.3). Eksporto/importo arakhel o `gm`.

### 11 oktombri 2026 (v7.3)
- Kopirime rezumato e simulaţiako (šampioni, o dujto, o trito, o maj šukar golcaris) ando baneri “Grupe” thaj “Finale”.
- CSP: `script-src` pe SHA-256 hash, bi `'unsafe-inline'`.

### 11 oktombri 2026 (v7.2)
- O bar e dopaćipnasko thaj o panelo e kontrolenđo si akana landmark-e (`section` le nav): axe 0 violaţie, le `region`.
- I lista “Mučh” si grupimi pe grupe (A–L) vaś jekh plošno bloko e 48 pozicienđo; bi o fal “⚡” prefikso.
- Pe ekrane ≤520 px o header thaj o dopaćipen si maj kompakto, thaj o panelo e kontrolenđo si jekh rig horizontalno scrollabilo (lel but maj cikno than pe ekrano).
- O eliminaţiako sistemo diagrama šaj te phandel pe klaviaturasa; versia v7.2.
