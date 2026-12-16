# Simulatori i Kupës së Botës 2026 (jozyrtar)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 8.4.1 (i mëparshmi: v8.3.7) · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë (nuk nevojitet rrjet; të gjitha të dhënat, përfshirë arkivin e rezultateve reale, janë brenda një skedari të vetëm)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një simulator fiktiv i Kupës së Botës 2026 (48 skuadra, 104 ndeshje) në një skedar të vetëm HTML, pa server dhe pa llogari. **Nuk është i lidhur me FIFA-n dhe nuk është parashikim. Rezultatet e simulatorit janë të shpikura; skeda e veçantë “Arkivi real” (v8.1.0) përmban rezultatet reale të verifikuara të turneut, të shënuara qartë ✅ REALE.**

**Aplikacioni online:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një lojë/eksperiment simulimi: aplikacioni gjeneron rastësisht një turne të plotë (grupet, vendet e treta, raundi i 32-ve, raundi i 16-ve, çerekfinalet, gjysmëfinalet, ndeshja për vendin e tretë dhe finalja), me rezultate, shënues me minutën, karton, pezullime dhe statistika ndeshjesh. Formati (12 grupe me nga 4, dy të parët plus 8 skuadrat më të mira të vendit të tretë, 32 skuadra në fazën eliminuese) dhe grupet ndjekin turneun real të 11 qershorit – 19 korrikut 2026; **rezultatet janë shpikur nga një model i thjeshtë** (forca subjektive 1–5 për çdo skuadër, golat sipas shpërndarjes së Poissonit, një farë (seed)). Turneu real ka përfunduar; asgjë në aplikacion nuk pasqyron çfarë ndodhi realisht në fushë.

## Arkivi real (v8.1.0)

Turneu real përfundoi më 19 korrik 2026 (Spanja mundi Argjentinën 1–0 pas kohës shtesë në stadiumin MetLife; Ferran Torres, 106'; Anglia mundi Francën 6–4 në ndeshjen për vendin e tretë). Skeda **📖 Arkivi real** shfaq tabelat reale të grupeve (llogaritur nga 72 rezultatet e grupeve), raundin real të 32-ve deri te finalja, datën dhe burimet, të shënuara ✅ REALE; çdo skedë tjetër mbetet një simulim FIKTIV “po sikur”, dhe arkivi krahason kampionin real me simulimin tuaj aktual. Verifikuar në internet më 2026-10-27: rezultatet dhe tabelat e grupeve nga faqet e Wikipedias “2026 FIFA World Cup Group A–L” dhe CBS Sports; rezultatet e fazës eliminuese nga worldcupmatchtime.com, të kryqëzuara me Wikipedian dhe raportimet e shtypit. **Grupi F mbështetet në një burim të vetëm (CBS Sports) dhe është shënuar “për t’u verifikuar”.** Shënuesit, kartonët dhe statistikat e ndeshjeve të turneut real nuk përfshihen. Tekstet e ndërfaqes së arkivit ekzistojnë në rumanisht dhe anglisht; 6 gjuhët e tjera shfaqin tekstin anglisht (nuk është verifikuar nga folës nativë).

Përditësimi 8.3.0: **modaliteti i arkivit** — nga 20 korriku 2026 (finalja reale u luajt më 19 korrik) faqja hapet te skeda “Arkivi real” (rezultate reale); një banderolë ofron “Hap simulatorin” dhe “Kthehu te arkivi”, zgjedhja mbahet mend, dhe `?mode=sim` e detyron simulatorin. Asnjë rezultat nuk shpiket: arkivi përdor të dhënat që janë tashmë në faqe.

Përditësimi 8.2.0: grupi F tani është konfirmuar nga disa burime (rezultatet dhe tabela përfundimtare nga katër; datat e ndeshjeve dhe stadiumet nga 2–3), dhe gjashtë ndeshjet e tij shfaqin datën dhe stadiumin. Datat/stadiumet, shënuesit dhe kartonët e grupeve të tjera ende nuk shfaqen (nuk janë konfirmuar nga 2+ burime).

## Veçoritë

- **Shumë-turne (v8.0.0):** në modalitetin Grumbull, ekzekutoni 10–5000 turne (farë opsionale e riprodhueshme) dhe shihni, për secilën skuadër, përqindjen e turneve që arrijnë raundin e 32-ve, raundin e 16-ve, çerekfinalet, gjysmëfinalet, finalen dhe titullin, me marzhin e kampionimit 95%. Përdor vlerat e paracaktuara ose ato të Redaktuesit të forcave. Shprehimisht FIKTIV — jo parashikim; eksport CSV dhe kopjim i top 10.
Verifikuar në kod dhe në shfletues (Chromium headless):
- Simulim i plotë me një klikim (butoni “Ekzekuto” ose tasti R), me farën të shfaqur; “Ripërsërit” nga historiku e përsërit të njëjtin simulim (e njëjta farë dhe të njëjtat forca).
- “Detyro”: ju zgjidhni një skuadër që duhet të fitojë turneun e simuluar (ajo merr një bonus force, dhe rezultatet e saj në fazën eliminuese rregullohen). Është një skenar “po sikur”, pa vlerë statistikore.
- Përmbledhja e simulimit aktual (kampioni, i dyti, vendi i tretë, golashënuesi kryesor) në banderolën e “Grupeve” dhe “Finaleve”, me butonin “📋 Kopjo përmbledhjen”: kopjon një tekst të thjeshtë që thotë se simulimi është fiktiv (adresa e faqes shtohet vetëm kur faqja shërbehet përmes http/https).
- Grupe me klasifikime dhe rregulla barazimi (pikë, ndeshje direkte, diferencë golash, gola, fair play nga kartonët e simuluar, pastaj short me farën), renditja e vendeve të treta, tabela eliminuese me numërimin zyrtar të ndeshjeve (M73–M104) dhe një diagram SVG.
- Shpërndarja e vendeve të treta në raundin e 32-ve sipas tabelës me 495 kombinime (Shtojca C e rregullores), e transkriptuar nga burime publike (shih “Kufizimet”).
- Shënues me minutën (përfshirë kohën shtesë, penalltinë, goditjen e lirë, autogolin), karton të verdhë/të kuq, pezullime (2 të verdhë = 1 ndeshje; i kuq = 1 ndeshje; kartonët e verdhë fshihen pas grupeve dhe pas çerekfinaleve), renditja e golashënuesve.
- Probabilitetet e shfaqura për ndeshjet eliminuese: llogaritur nga i njëjti model Poisson që përdor simulimi (nuk janë parashikime).
- Historiku (maksimumi 50 simulime, në shfletues) me filtrim, etiketa, krahasim të 2–4 simulimeve, statistika të përgjithshme, statistika për skuadër dhe për përballje direkte, statistika për stadium.
- Grumbull: 50 / 200 / 500 / 1000 simulime; tregon frekuencat e modelit (jo probabilitetet reale të turneut).
- Redaktues i forcave (1–5 për secilën skuadër) me paraklasa dhe paraklasa të personalizuara të ruajtura lokalisht.
- Eksport / import JSON i historikut; lidhje ndarjeje `#s=…` (simulimi i ngjeshur në adresë).
- Orët e ndeshjeve në ET dhe në orën e Rumanisë (ET + 7 orë), modalitet kompakt, arritje, printim, shkurtore tastiere (mund të çaktivizohen nga udhëzuesi).

## Si përdoret

1. Hapni faqen; në ngarkimin e parë gjenerohet automatikisht një simulim.
2. Shtypni “🎲 Ekzekuto” (ose R) për një të ri; opsionalisht zgjidhni më parë një skuadër te “Detyro”.
3. Kaloni nëpër fazat në shiritin e skedave: Grupet, Vendi i 3-të, R32, Raundi i 16-ve, Çerekfinalet, Gjysmëfinalet, Finalet.
4. Te “Historiku” mund të shihni, ripërsërisni (Ripërsërit), etiketoni, ndani (🔗 Ndaj), krahasoni ose fshini simulime.
5. Te “Grumbulli” zgjidhni numrin e simulimeve dhe lexoni frekuencat e rezultateve.
6. “🎚️ Forcat” hap redaktuesin e forcave; ndryshimet ndikojnë simulimet e ardhshme.
7. “⬇️ Eksporto” ruan historikun në një skedar JSON; “⬆️ Importo” e ngarkon përsëri.
8. Tasti “?” hap udhëzuesin me shkurtoret; Esc mbyll dritaret.

## Privatësia dhe rrjeti

- Nuk ka kërkesa rrjeti: nuk gjeta në kod asnjë `fetch`, XHR, WebSocket, skript, shkronja, imazh ose iframe të jashtëm. Faqja përmban një politikë CSP (`connect-src 'none'`, `default-src 'none'`) që i bllokon; i vetmi URL në skedar është hapësira e emrave SVG, e cila nuk aksesohet.
- Hoste të jashtëm të kontaktuar: **asnjë**. Nuk ka telemetri, llogari ose cookie.
- Ruajtje lokale (`localStorage`, çelësa me prefiksin `cupa-mondiala-2026.`): historiku i simulimeve, forcat dhe paraklasat e personalizuara, skedat e vizituara, modaliteti kompakt, cilësimi i shkurtoreve dhe disa shenja arritjesh. Nëse `localStorage` është i bllokuar (për shembull në modalitetin privat), aplikacioni funksionon, dhe historiku mbetet vetëm në seancë. Nëse hapësira mbushet, simulimet më të vjetra hiqen dhe njoftoheni.
- Shënim: në GitHub Pages të gjitha faqet `chiuta.github.io/...` ndajnë të njëjtin `localStorage` (e njëjta origjinë); çelësat e këtij aplikacioni kanë prefiks, por faqe të tjera në të njëjtin domen mund t’i lexojnë ose modifikojnë.
- Lidhjet `#s=…` dhe skedarët JSON të importuar trajtohen si të dhëna të pabesueshme: madhësi të kufizuara (edhe pas dekompresimit), JSON i validuar rreptësisht, fusha të rindërtuara nga vlera të lejuara dhe të shfaqura si tekst (mbrojtje kundër XSS, “zip bombs” dhe prototype pollution). Një lidhje e marrë kërkon konfirmimin tuaj para importit.
- Nuk kërkon asnjë leje të shfletuesit (kamera, vendndodhja, njoftime etj.). Ndarja e lidhjes përdor kujtesën e fragmenteve (clipboard) vetëm me veprimin tuaj.
- Aplikacioni nuk është PWA i instalueshëm: nuk ka service worker; funksionon offline vetëm nëse e ruani skedarin ose shfletuesi e mban në cache.

## Kufizimet dhe paralajmërimet

- **Simulim fiktiv.** Rezultatet, golat, kartonët dhe statistikat janë të rastësishme. Nuk janë rezultatet reale të turneut dhe nuk janë parashikime. Vlerat te “Grumbulli” pasqyrojnë forcat subjektive të zgjedhura, jo probabilitete reale.
- **Lojtarë realë.** Emrat e lojtarëve përdoren vetëm si etiketa; golat, kartonët dhe pezullimet që u atribuohen janë të shpikura. Listat e skuadrave në aplikacion nuk janë zyrtare dhe nuk janë verifikuar.
- **Model i thjeshtuar.** Që nga v7.4 mesatarja e modelit është ≈2,7 gola për ndeshje (matur mbi 300 simulime: 2,69, përfshirë kohën shtesë; në Kupat e fundit të Botës ≈2,6–2,8); më parë ishte ≈3,7. Simulimet e vjetra mbeten të shënuara në aplikacion dhe “Ripërsërit” i riprodhon saktësisht me modelin e tyre. Nuk ka lëndime, formë ose lista reale skuadrash; penalltitë, goditjet e lira, autogolat dhe koha shtesë kanë përqindje fikse.
- **Kalendari.** Grupet i përgjigjen shortit real (verifikuar në faqen e turneut në Wikipedia). Datat, stadiumet dhe orët (ET) vijnë nga kalendarë publikë të palëve të treta (një për grupet, një tjetër për raundin e 32-ve, një tjetër për raundin e 16-ve deri te finalja); orët nga raundi i 16-ve e tutje janë ato të versionit fillestar të aplikacionit dhe nuk janë konfirmuar në mënyrë të pavarur. Mund të ketë gabime.
- **Vendet e treta (Shtojca C).** Tabela me 495 kombinime u transkriptua nga Wikipedia (përfshirë një pasqyrë të saj) dhe u validua automatikisht: plotësia, grupet e pranueshme për çdo ndeshje, pajtueshmëria me rastin real të dokumentuar (rreshti 67). Nuk është krahasuar rresht pas rreshti me PDF-në zyrtare të FIFA-s.
- **Rregullat e barazimit.** Për një barazim të plotë, bëhet short me farën e simulimit; renditja e FIFA-s nuk përdoret.
- **Fara.** Gjeneratori mulberry32 ka një farë 32-bit: i riprodhueshëm, por jo kriptografik. Një ripërsëritje identike supozon të njëjtin motor; simulimet e krijuara me versione më të hershme (të shënuara në aplikacion) përdornin një tabelë eliminuese të përafërt dhe nuk riprodhohen saktësisht.
- Nuk është i lidhur me FIFA-n; “FIFA”, “World Cup” dhe emrat e skuadrave, stadiumeve dhe lojtarëve u përkasin pronarëve të tyre dhe përdoren vetëm në mënyrë përshkruese.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk ka nevojë për server ose internet. Lidhjet e ndarjes përdorin adresën e skedarit të hapur (në `file://` mund të jenë të gjata dhe të papërdorshme në shfletues të tjerë).

## Licenca

MIT — shihni skedarin `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Një simulator jozyrtar, fiktiv i formatit të Kupës së Botës FIFA 2026 (48 skuadra, 104 ndeshje) në një skedar HTML offline. Të gjitha rezultatet, shënuesit, kartonët dhe statistikat janë dalje e rastësishme e një modeli të thjeshtë Poisson me forca subjektive skuadrash; nuk janë rezultate reale ose parashikime, dhe emrat e lojtarëve janë thjesht etiketa. Janë implementuar rregullat e barazimit në grupe, tabela zyrtare eliminuese dhe shpërndarja e vendeve të treta (tabela e Shtojcës C, e transkriptuar nga burime publike); importet dhe lidhjet e ndara validohen rreptësisht. Pa kërkesa rrjeti, pa telemetri; të dhënat qëndrojnë në localStorage. Nuk është i lidhur me FIFA-n.

## Historiku / Regjistri i ndryshimeve

### 7.6.6 — 2026-10-23

- Aksesueshmëria: butoni “Kopjo përmbledhjen” nuk ka më një aria-label që ndryshon nga teksti i dukshëm (WCAG 2.5.3 Label in Name) në gjuhët e tjera nga rumanishtja; shpjegimi mbetet si title; hashi CSP u rillogarit.

### 7.6.5 — 2026-10-23
- Çelësat e ruajtjes tani mbajnë prefiksin e aplikacionit (`cupa-mondiala-2026.*`); të dhënat ekzistuese (historiku, forcat, paraklasat, gjuha, cilësimet) migrohen automatikisht në nisje, dhe kopjet e vjetra `.fff.json` mund të importohen ende.
- fff-kit 1.2.0: ruajtja pa prefiks u korrigjua
- Alert/confirm/prompt-et natyrore u zëvendësuan me dialogë të aksesueshëm e të përkthyer FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u korrigjuan

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 7.6.1 — 2026-10-22
- Aksesueshmëria dhe celulari: dialogët bllokues të shfletuesit (sinjalizime, konfirmime, kërkesa teksti) u zëvendësuan me njoftime jobllokuese dhe dialogë modalë të përkthyer (8 gjuhë), përfshirë zgjidhjen alternative për clipboard-in te përmbledhja dhe lidhja e ndarjes.
- Celulari: teksti është të paktën 12 px në ekrane të ngushta dhe përmbledhja e njoftimit të trillimit ka një objektiv prekjeje më të madh.
- Etiketa teknike tani liston 8 gjuhët e ndërfaqes (opsione statike në përzgjedhësin e gjuhës).

### 7.5.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (v7.4)
- Modeli i golave u rikalibrua: intensitetet e Poissonit shkallëzohen me 0,72, nga ≈3,7 në ≈2,7 gola/ndeshje (probabilitetet e shfaqura përdorin të njëjtin shkallëzim).
- Çdo simulim tani ka fushën `gm` (modeli i golave); ato të krijuara më parë (`gm` mungon) shfaqen me një shënim dhe “Ripërsërit” i riprodhon identikisht me modelin e vjetër (verifikuar: e njëjta farë, të njëjtat rezultate si në v7.3). Eksporti/importi ruan `gm`.

### 11 tetor 2026 (v7.3)
- Përmbledhje e kopjueshme e simulimit (kampioni, i dyti, vendi i tretë, golashënuesi kryesor) në banderolat “Grupet” dhe “Finalet”.
- CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`.

### 11 tetor 2026 (v7.2)
- Shiriti i paralajmërimit dhe paneli i kontrolleve tani janë landmarks (`section` me emër): axe 0 shkelje, përfshirë `region`.
- Lista “Detyro” është e grupuar sipas grupeve (A–L) në vend të një blloku të sheshtë me 48 zëra; pa prefiksin e përsëritur “⚡”.
- Në ekrane ≤520 px koka dhe paralajmërimi janë më kompakte, dhe paneli i kontrolleve është një rresht i vetëm që rrëshqitet horizontalisht (zë shumë më pak ekran).
- Diagrama e tabelës eliminuese është e fokusueshme me tastierë; versioni v7.2.
