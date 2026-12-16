# Simulilo de la Mondpokalo 2026 (neoficiala)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 8.4.1 (antaŭa: v8.3.7) · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** komplete (neniu reto necesas; ĉiuj datumoj, inkluzive de la arkivo de realaj rezultoj, estas en la unu sola dosiero)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fikcia simulilo de la Mondpokalo 2026 (48 teamoj, 104 matĉoj) en unu HTML-dosiero, sen servilo kaj sen konto. **Ĝi ne rilatas al FIFA kaj ne estas prognozo. La rezultoj de la simulilo estas elpensitaj; la aparta langeto «Reala arkivo» (v8.1.0) enhavas la kontrolitajn realajn rezultojn de la turniro, klare markitajn ✅ REALA.**

**Reta apliko:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Simula ludo/eksperimento: la apliko hazarde generas kompletan turniron (grupojn, trionajn lokojn, finalon de 32, finalon de 16, kvaronfinalojn, duonfinalojn, matĉon pri la tria loko kaj finalon), kun poentoj, golintoj kun la minuto, kartoj, suspendoj kaj matĉaj statistikoj. La formato (12 grupoj po 4, la unuaj du plus la plej bonaj 8 trionaj teamoj, 32 teamoj en la eliminara fazo) kaj la grupoj sekvas la veran turniron de la 11-a de junio ĝis la 19-a de julio 2026; **la rezultoj estas elpensitaj per simpla modelo** (subjektivaj fortoj 1–5 por ĉiu teamo, goloj laŭ la distribuo de Poisson, semo). La vera turniro finiĝis; nenio en la apliko spegulas tion, kio efektive okazis sur la kampo.

## Reala arkivo (v8.1.0)

La vera turniro finiĝis la 19-an de julio 2026 (Hispanio venkis Argentinon 1–0 post kromtempo en la stadiono MetLife; Ferran Torres, 106'; Anglio venkis Francion 6–4 en la matĉo pri la tria loko). La langeto **📖 Reala arkivo** montras la realajn grupajn tabelojn (kalkulitajn el la 72 grupaj rezultoj), la realan vojon de la finalo de 32 ĝis la finalo, la daton kaj la fontojn, markitajn ✅ REALA; ĉiuj aliaj langetoj restas FIKCIA simulado «kio se», kaj la arkivo komparas la realan ĉampionon kun via nuna simulado. Kontrolite en la reto je 2026-10-27: grupaj rezultoj kaj tabeloj el la Vikipediaj paĝoj «2026 FIFA World Cup Group A–L» kaj el CBS Sports; eliminaj rezultoj el worldcupmatchtime.com, kruckontrolitaj kun Vikipedio kaj gazetaraj raportoj. **La grupo F baziĝas sur unu sola fonto (CBS Sports) kaj estas markita «por kontroli».** Golintoj, kartoj kaj matĉaj statistikoj de la vera turniro ne estas inkluzivitaj. La interfacaj tekstoj de la arkivo ekzistas en la rumana kaj la angla; la aliaj 6 lingvoj montras la anglan tekston (ne kontrolite de denaskaj parolantoj).

Ĝisdatigo 8.3.0: **arkiva reĝimo** — ekde la 20-a de julio 2026 (la reala finalo estis la 19-an de julio) la paĝo malfermiĝas ĉe la langeto «Reala arkivo» (realaj rezultoj); rubando proponas «Malfermi la simulilon» kaj «Reen al la arkivo», la elekto estas memorata, kaj `?mode=sim` devigas la simulilon. Neniuj rezultoj estas elpensitaj: la arkivo uzas la datumojn jam ĉeestantajn en la paĝo.

Ĝisdatigo 8.2.0: la grupo F nun estas konfirmita de pluraj fontoj (poentoj kaj fina tabelo de kvar; matĉaj datoj kaj stadionoj de 2–3), kaj ĝiaj ses matĉoj montras daton kaj stadionon. Datoj/stadionoj, golintoj kaj kartoj de la aliaj grupoj ankoraŭ ne estas montrataj (ne konfirmitaj de 2+ fontoj).

## Funkcioj

- **Plurturniro (v8.0.0):** en la reĝimo Serio (Batch), ruli 10–5000 turnirojn (laŭvole kun reprodukebla semo) kaj vidi, por ĉiu teamo, la procenton de turniroj, en kiuj ĝi atingis la finalon de 32, la finalon de 16, kvaronfinalojn, duonfinalojn, la finalon kaj la titolon, kun la 95-procenta specimena marĝeno. Uzas implicitajn valorojn aŭ valorojn de la Fortoredaktilo. Eksplicite FIKCIA — ne prognozo; CSV-eksporto kaj kopio de la unuaj 10.
Kontrolite en la kodo kaj en la retumilo (headless Chromium):
- Kompleta simulado per unu alklako (butono «Ruli» aŭ klavo R), kun montrata semo; «Reludi» el la historio refaras la saman simuladon (sama semo kaj samaj fortoj).
- «Devigi»: vi elektas teamon, kiu devas venki en la simulita turniro (ĝi ricevas forto-bonuson, kaj ĝiaj eliminaj rezultoj estas aranĝitaj). Ĝi estas scenaro «kio se», sen statistika valoro.
- Resumo de la nuna simulado (ĉampiono, dua loko, tria loko, plej bona golinto) en la rubando de «Grupoj» kaj «Finaloj», kun la butono «📋 Kopii resumon»: ĝi kopias simplan tekston, kiu deklaras, ke la simulado estas fikcia (la adreso de la paĝo aldoniĝas nur kiam la paĝo estas servata per http/https).
- Grupoj kun klasifikoj kaj egalrompiloj (poentoj, rektaj renkontoj, golodiferenco, goloj, justludo laŭ la simulitaj kartoj, poste lotumo kun la semo), rangotabelo de trionaj lokoj, eliminara arbo kun la oficiala matĉa numerado (M73–M104) kaj SVG-diagramo.
- Atribuo de trionaj lokoj en la finalo de 32 laŭ la tabelo de 495 kombinoj (Aneksaĵo C de la regularo), transskribita el publikaj fontoj (vidu «Limoj»).
- Golintoj kun la minuto (inkluzive de kromtempo, penalto, liberbato, memgolo), flavaj/ruĝaj kartoj, suspendoj (2 flavaj = 1 matĉo; ruĝa = 1 matĉo; flavaj estas forigitaj post la grupoj kaj post la kvaronfinaloj), rangotabelo de plej bonaj golintoj.
- Probabloj montrataj por eliminaj matĉoj: kalkulitaj per la sama modelo de Poisson uzata de la simulado (ili ne estas prognozoj).
- Historio (maksimume 50 simulaĵoj, en la retumilo) kun filtrado, etikedoj, komparo de 2–4 simulaĵoj, kunmetitaj statistikoj, statistikoj laŭ teamo kaj rektaj duopaj, statistikoj laŭ stadiono.
- Serio (Batch): 50 / 200 / 500 / 1000 simulaĵoj; montras la frekvencojn de la modelo (ne realajn probablojn de la turniro).
- Fortoredaktilo (1–5 por ĉiu teamo) kun antaŭagordoj kaj proprajn antaŭagordojn konservitajn loke.
- JSON-eksporto / importo de la historio; kunhava ligilo `#s=…` (la simulado densigita en la adreson).
- Matĉaj horoj en ET kaj en rumana tempo (ET + 7 horoj), kompakta reĝimo, atingoj, presado, klavkombinoj (malŝalteblaj el la gvidilo).

## Kiel uzi

1. Malfermu la paĝon; ĉe la unua ŝargo simulado estas generata aŭtomate.
2. Premu «🎲 Ruli» (aŭ R) por nova; laŭvole unue elektu teamon sub «Devigi».
3. Trairu la etapojn en la langeta strio: Grupoj, 3-a loko, F32, Finalo de 16, Kvaronfinaloj, Duonfinaloj, Finaloj.
4. En «Historio» vi povas vidi, refari (Reludi), etikedi, kunhavigi (🔗 Kunhavigi), kompari aŭ forigi simulaĵojn.
5. En «Serio» elektu la nombron de simulaĵoj kaj legu la frekvencojn de rezultoj.
6. «🎚️ Fortoj» malfermas la fortoredaktilon; ŝanĝoj efikas sur estontaj simulaĵoj.
7. «⬇️ Eksporti» konservas la historion en JSON-dosieron; «⬆️ Importi» reŝargas ĝin.
8. La klavo «?» malfermas la gvidilon kun la klavkombinoj; Esc fermas la fenestrojn.

## Privateco kaj reto

- Ne ekzistas retaj petoj: mi trovis neniun eksteran `fetch`, XHR, WebSocket, skripton, tiparon, bildon aŭ iframe en la kodo. La paĝo enhavas CSP-politikon (`connect-src 'none'`, `default-src 'none'`), kiu blokas ilin; la sola URL en la dosiero estas la nomspaco de SVG, kiu ne estas alirata.
- Kontaktitaj eksteraj gastigantoj: **neniu**. Ne ekzistas telemetrio, konto aŭ kuketoj.
- Loka konservado (`localStorage`, ŝlosiloj kun la prefikso `cupa-mondiala-2026.`): la historio de simulaĵoj, la propraj fortoj kaj antaŭagordoj, la vizititaj langetoj, la kompakta reĝimo, la agordo pri klavkombinoj kaj kelkaj markoj de atingoj. Se `localStorage` estas blokita (ekzemple en privata reĝimo), la apliko funkcias, kaj la historio restas nur en la seanco. Se la spaco pleniĝas, la plej malnovaj simulaĵoj estas forigitaj kaj vi estas sciigata.
- Noto: en GitHub Pages ĉiuj paĝoj `chiuta.github.io/...` kunhavas la saman `localStorage` (sama origino); la ŝlosiloj de ĉi tiu apliko havas prefikson, sed aliaj paĝoj en la sama domajno povus legi aŭ modifi ilin.
- Ligiloj `#s=…` kaj importitaj JSON-dosieroj estas traktataj kiel nefidindaj datumoj: limigitaj grandoj (ankaŭ post malkunpremo), strikte validigita JSON, kampoj rekonstruitaj el permesitaj valoroj kaj montrataj kiel teksto (protekto kontraŭ XSS, «zip bombs» kaj prototipa poluado). Ricevita ligilo petas vian konfirmon antaŭ importo.
- Ĝi petas neniujn permesojn de la retumilo (kamerao, loko, sciigoj ktp.). Ligila kunhavigo uzas la poŝtabulon nur laŭ via ago.
- La apliko ne estas instalebla PWA: ĝi ne havas service worker; ĝi funkcias senrete nur se vi konservas la dosieron aŭ la retumilo tenas ĝin en la kaŝmemoro.

## Limoj kaj avertoj

- **Fikcia simulado.** La poentoj, goloj, kartoj kaj statistikoj estas hazardaj. Ili ne estas la realaj rezultoj de la turniro kaj ne estas prognozoj. La valoroj en «Serio» spegulas la elektitajn subjektivajn fortojn, ne realajn probablojn.
- **Realaj ludantoj.** Nomoj de ludantoj estas uzataj nur kiel etikedoj; la goloj, kartoj kaj suspendoj atribuitaj al ili estas elpensitaj. La taĉmentoj en la apliko ne estas la oficialaj kaj ne estis kontrolitaj.
- **Simpligita modelo.** Ekde v7.4 la meznombro de la modelo estas ≈2,7 goloj por matĉo (mezurite en 300 simulaĵoj: 2,69, inkluzive de kromtempo; en lastaj Mondpokaloj ≈2,6–2,8); antaŭe ĝi estis ≈3,7. Malnovaj simulaĵoj restas markitaj en la apliko kaj «Reludi» reproduktas ilin precize kun ilia propra modelo. Ne ekzistas vundoj, formo aŭ realaj taĉmentoj; penaltoj, liberbatoj, memgoloj kaj kromtempo havas fiksajn procentojn.
- **Kalendaro.** La grupoj respondas al la vera lotado (kontrolite en la Vikipedia paĝo de la turniro). La datoj, stadionoj kaj horoj (ET) devenas de publikaj kalendaroj de triaj partioj (unu por la grupoj, alia por la finalo de 32, alia por la finalo de 16 ĝis la finalo); la horoj ekde la finalo de 16 estas tiuj de la komenca versio de la apliko kaj ne estis sendepende konfirmitaj. Povas esti eraroj.
- **Trionaj lokoj (Aneksaĵo C).** La tabelo de 495 kombinoj estis transskribita el Vikipedio (inkluzive de spegulo de ĝi) kaj aŭtomate validigita: kompleteco, elekteblaj grupoj por ĉiu matĉo, konsento kun la dokumentita reala kazo (vico 67). Ĝi ne estis komparita vico post vico kun la oficiala PDF de FIFA.
- **Egalrompiloj.** Ĉe plena egaleco, oni lotumas per la semo de la simulado; la rangotabelo de FIFA ne estas uzata.
- **Semo.** La generilo mulberry32 havas 32-bitan semon: reprodukeblan, sed ne kriptografian. Identa reludo supozas la saman motoron; simulaĵoj kreitaj per pli fruaj versioj (markitaj en la apliko) uzis proksimuman eliminaran arbon kaj ne reproduktiĝas precize.
- Ne rilatas al FIFA; «FIFA», «World Cup» kaj la nomoj de teamoj, stadionoj kaj ludantoj apartenas al siaj posedantoj kaj estas uzataj nur priskribe.

## Rulado loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi bezonas nek servilon nek interreton. Kunhavigaj ligiloj uzas la adreson de la malfermita dosiero (ĉe `file://` ili povas esti longaj kaj neuzeblaj en aliaj retumiloj).

## Licenco

MIT — vidu la dosieron `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Neoficiala, fikcia simulilo de la formato de la FIFA-Mondpokalo 2026 (48 teamoj, 104 matĉoj) en unu senreta HTML-dosiero. Ĉiuj poentoj, golintoj, kartoj kaj statistikoj estas hazarda eligo de simpla modelo de Poisson kun subjektivaj teamfortoj; ili ne estas realaj rezultoj nek prognozoj, kaj nomoj de ludantoj estas nuraj etikedoj. Grupaj egalrompiloj, la oficiala eliminara arbo kaj la atribuo de trionaj lokoj (tabelo de Aneksaĵo C, transskribita el publikaj fontoj) estas efektivigitaj; importoj kaj kunhavigitaj ligiloj estas strikte validigataj. Neniuj retaj petoj, neniu telemetrio; la datumoj restas en localStorage. Ne rilatas al FIFA.

## Historio / Ŝanĝprotokolo

### 7.6.6 — 2026-10-23

- Alirebleco: la butono «Kopii resumon» ne plu havas aria-label diferencan de sia videbla teksto (WCAG 2.5.3, etikedo en la nomo) en nerumanaj lingvoj; la klarigo restas kiel titolo (title); la CSP-haketo rekalkulita.

### 7.6.5 — 2026-10-23
- Konservaj ŝlosiloj nun portas la prefikson de la apliko (`cupa-mondiala-2026.*`); ekzistantaj datumoj (historio, fortoj, antaŭagordoj, lingvo, agordoj) estas migrataj aŭtomate ĉe starto, kaj malnovaj kopioj `.fff.json` ankoraŭ povas esti importataj.
- fff-kit 1.2.0: riparita konservado sen prefikso
- Denaskaj alert/confirm/prompt anstataŭitaj per alireblaj, tradukitaj dialogoj FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; riparitaj tuŝcelaj areoj/teksto

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 7.6.1 — 2026-10-22
- Alirebleco kaj poŝaparatoj: la blokantaj retumilaj dialogoj (avertoj, konfirmoj, tekstaj demandoj) estas anstataŭitaj per neblokantaj sciigoj kaj tradukitaj modalaj dialogoj (8 lingvoj), inkluzive de la rezerva vojo per poŝtabulo por la resumo kaj la kunhava ligilo.
- Poŝaparatoj: la teksto estas almenaŭ 12 px sur mallarĝaj ekranoj kaj la resumo de la fikcia averto havas pli grandan tuŝcelan areon.
- La teknika etikedo nun listigas la 8 interfacajn lingvojn (statikaj elektoj en la lingva elektilo).

### 7.5.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 12-a de oktobro 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apliko

### 11-a de oktobro 2026 (v7.4)
- La golmodelo estis rekalibrita: la intensecoj de Poisson estas skalitaj per 0,72, de ≈3,7 al ≈2,7 goloj/matĉo (la montrataj probabloj uzas la saman skaladon).
- Ĉiu simulado nun havas la kampon `gm` (golmodelo); tiuj kreitaj pli frue (mankas `gm`) estas montrataj kun noto kaj «Reludi» reproduktas ilin identece kun la malnova modelo (kontrolite: sama semo, samaj poentoj kiel en v7.3). Eksporto/importo konservas `gm`.

### 11-a de oktobro 2026 (v7.3)
- Kopiebla resumo de la simulado (ĉampiono, dua loko, tria loko, plej bona golinto) en la rubandoj de «Grupoj» kaj «Finaloj».
- CSP: `script-src` per SHA-256-haketo, sen `'unsafe-inline'`.

### 11-a de oktobro 2026 (v7.2)
- La averta stango kaj la panelo de kontroloj nun estas orientiloj (`section` kun nomo): axe 0 malobservoj, inkluzive de `region`.
- La listo «Devigi» estas grupigita laŭ grupoj (A–L) anstataŭ plata bloko de 48 eroj; sen la ripetata prefikso «⚡».
- Sur ekranoj ≤520 px la kapo kaj la averto estas pli kompaktaj, kaj la kontrola panelo estas unu horizontale ruluma vico (ĝi okupas multe malpli da ekrano).
- La diagramo de la eliminara arbo estas fokusebla per klavaro; versio v7.2.
