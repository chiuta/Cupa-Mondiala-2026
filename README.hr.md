# Simulator Svjetskog prvenstva 2026. (neslužbeni)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 8.4.1 (prethodna: v8.3.7) · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (mreža nije potrebna; svi podaci, uključujući arhiv stvarnih rezultata, nalaze se u jednoj datoteci)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Izmišljeni simulator Svjetskog prvenstva 2026. (48 momčadi, 104 utakmice) u jednoj HTML datoteci, bez poslužitelja i bez računa. **Nije povezan s FIFA-om i nije prognoza. Rezultati simulatora izmišljeni su; zasebna kartica „Stvarni arhiv“ (v8.1.0) sadrži provjerene stvarne rezultate turnira, jasno označene ✅ REAL.**

**Aplikacija uživo:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Screenshot](screenshot.en.png)

## Što je to

Simulacijska igra/eksperiment: aplikacija nasumično generira cijeli turnir (skupine, treća mjesta, šesnaestina finala, osmina finala, četvrtfinale, polufinale, utakmica za treće mjesto i finale) s rezultatima, strijelcima s minutom, kartonima, suspenzijama i statistikom utakmica. Format (12 skupina po 4, prve dvije plus 8 najboljih trećeplasiranih momčadi, 32 momčadi u nokaut fazi) i skupine prate stvarni turnir od 11. lipnja do 19. srpnja 2026.; **rezultati su izmišljeni jednostavnim modelom** (subjektivne jakosti 1–5 za svaku momčad, golovi prema Poissonovoj raspodjeli, seed). Stvarni turnir je završio; ništa u aplikaciji ne odražava što se doista dogodilo na terenu.

## Stvarni arhiv (v8.1.0)

Stvarni turnir završio je 19. srpnja 2026. (Španjolska je pobijedila Argentinu 1:0 nakon produžetaka na stadionu MetLife; Ferran Torres, 106.; Engleska je pobijedila Francusku 6:4 u utakmici za treće mjesto). Kartica **📖 Stvarni arhiv** prikazuje stvarne tablice skupina (izračunate iz 72 rezultata skupina), stvarne utakmice od šesnaestine finala do finala, datum i izvore, označene ✅ REAL; svaka druga kartica ostaje IZMIŠLJENA simulacija „što bi bilo kad bi“, a arhiv uspoređuje stvarnog prvaka s vašom trenutačnom simulacijom. Provjereno na webu 2026-10-27: rezultati i tablice skupina sa stranica Wikipedije „2026 FIFA World Cup Group A–L“ i s CBS Sportsa; rezultati nokaut faze s worldcupmatchtime.com, unakrsno provjereni s Wikipedijom i novinskim izvješćima. **Skupina F temelji se na jednom izvoru (CBS Sports) i označena je „za provjeru“.** Strijelci, kartoni i statistika utakmica stvarnog turnira nisu uključeni. Tekstovi sučelja arhiva postoje na rumunjskom i engleskom; ostalih 6 jezika prikazuje engleski tekst (nije provjeren od izvornih govornika).

Ažuriranje 8.3.0: **način arhiva** — od 20. srpnja 2026. (stvarno finale bilo je 19. srpnja) stranica se otvara na kartici „Stvarni arhiv“ (stvarni rezultati); baner nudi „Otvori simulator“ i „Natrag u arhiv“, izbor se pamti, a `?mode=sim` prisiljava simulator. Ne izmišljaju se nikakvi rezultati: arhiv koristi podatke koji su već u stranici.

Ažuriranje 8.2.0: skupina F sada je potvrđena iz više izvora (rezultati i konačna tablica iz četiri; datumi utakmica i stadioni iz 2–3), a njezinih šest utakmica prikazuje datum i stadion. Datumi/stadioni, strijelci i kartoni ostalih skupina i dalje se ne prikazuju (nisu potvrđeni iz 2+ izvora).

## Značajke

- **Više turnira (v8.0.0):** u načinu Serija pokrenite 10–5000 turnira (neobvezni ponovljivi seed) i vidite za svaku momčad postotak turnira u kojima stiže do šesnaestine finala, osmine finala, četvrtfinala, polufinala, finala i naslova, s 95 % marginom uzorkovanja. Koristi zadane vrijednosti ili vrijednosti iz uređivača jakosti. Izričito IZMIŠLJENO — nije prognoza; izvoz u CSV i kopiranje top 10.
Provjereno u kodu i u pregledniku (headless Chromium):
- Cjelovita simulacija jednim klikom (gumb „Pokreni“ ili tipka R), s prikazanim seedom; „Ponovi“ iz povijesti ponavlja istu simulaciju (isti seed i iste jakosti).
- „Nametni“: odabirete momčad koja mora pobijediti u simuliranom turniru (dobiva bonus na jakost, a njezini nokaut rezultati se namještaju). To je scenarij „što bi bilo kad bi“, bez statističke vrijednosti.
- Sažetak trenutačne simulacije (prvak, drugoplasirani, trećeplasirani, najbolji strijelac) u baneru „Skupine“ i „Finala“, s gumbom „📋 Kopiraj sažetak“: kopira običan tekst koji navodi da je simulacija izmišljena (adresa stranice dodaje se samo kada se stranica poslužuje preko http/https).
- Skupine s tablicama i pravilima za izjednačenje (bodovi, međusobni susreti, gol-razlika, golovi, fair play iz simuliranih kartona, zatim izvlačenje ždrijebom sa seedom), poredak trećeplasiranih, nokaut ždrijeb sa službenom numeracijom utakmica (M73–M104) i SVG dijagramom.
- Raspodjela trećeplasiranih u šesnaestinu finala prema tablici od 495 kombinacija (Prilog C pravilnika), prepisanoj iz javnih izvora (vidi „Ograničenja“).
- Strijelci s minutom (uključujući produžetke, jedanaesterac, slobodni udarac, autogol), žuti/crveni kartoni, suspenzije (2 žuta = 1 utakmica; crveni = 1 utakmica; žuti se brišu nakon skupina i nakon četvrtfinala), ljestvica najboljih strijelaca.
- Vjerojatnosti prikazane za nokaut utakmice: izračunate iz istog Poissonova modela koji koristi simulacija (nisu prognoze).
- Povijest (najviše 50 simulacija, u pregledniku) s filtriranjem, oznakama, usporedbom 2–4 simulacije, zbirnom statistikom, statistikom po momčadima i međusobnih susreta te statistikom po stadionima.
- Serija: 50 / 200 / 500 / 1000 simulacija; prikazuje učestalosti modela (ne stvarne vjerojatnosti turnira).
- Uređivač jakosti (1–5 za svaku momčad) s predlošcima i vlastitim predlošcima spremljenima lokalno.
- Izvoz / uvoz povijesti u JSON; poveznica za dijeljenje `#s=…` (simulacija sažeta u adresu).
- Vremena utakmica u ET i po rumunjskom vremenu (ET + 7 sati), kompaktni način, postignuća, ispis, tipkovnički prečaci (mogu se isključiti u vodiču).

## Kako koristiti

1. Otvorite stranicu; pri prvom učitavanju simulacija se generira automatski.
2. Pritisnite „🎲 Pokreni“ (ili R) za novu; po želji prvo odaberite momčad u „Nametni“.
3. Prođite faze na traci kartica: Skupine, 3. mjesta, R32, Osmina finala, Četvrtfinale, Polufinale, Finala.
4. U „Povijesti“ možete pregledavati, ponavljati (Ponovi), označavati, dijeliti (🔗 Podijeli), uspoređivati ili brisati simulacije.
5. U „Seriji“ odaberite broj simulacija i pročitajte učestalosti rezultata.
6. „🎚️ Jakosti“ otvara uređivač jakosti; promjene utječu na buduće simulacije.
7. „⬇️ Izvezi“ sprema povijest u JSON datoteku; „⬆️ Uvezi“ je ponovno učitava.
8. Tipka „?“ otvara vodič s prečacima; Esc zatvara prozore.

## Privatnost i mreža

- Nema mrežnih zahtjeva: u kodu nisam našao nijedan vanjski `fetch`, XHR, WebSocket, skriptu, font, sliku ni iframe. Stranica sadrži CSP politiku (`connect-src 'none'`, `default-src 'none'`) koja ih blokira; jedini URL u datoteci je SVG imenski prostor, kojem se ne pristupa.
- Kontaktirani vanjski poslužitelji: **nijedan**. Nema telemetrije, računa ni kolačića.
- Lokalna pohrana (`localStorage`, ključevi s prefiksom `cupa-mondiala-2026.`): povijest simulacija, vlastite jakosti i predlošci, posjećene kartice, kompaktni način, postavka prečaca i nekoliko oznaka postignuća. Ako je `localStorage` blokiran (na primjer u privatnom načinu), aplikacija radi, a povijest ostaje samo u sesiji. Ako se prostor napuni, najstarije simulacije se uklanjaju i bit ćete obaviješteni.
- Napomena: na GitHub Pages sve stranice `chiuta.github.io/...` dijele isti `localStorage` (isto podrijetlo); ključevi ove aplikacije imaju prefiks, ali druge stranice iste domene mogle bi ih čitati ili mijenjati.
- Poveznice `#s=…` i uvezene JSON datoteke tretiraju se kao nepouzdani podaci: ograničene veličine (i nakon dekompresije), strogo validiran JSON, polja ponovno izgrađena iz dopuštenih vrijednosti i prikazana kao tekst (zaštita od XSS-a, „zip bombi“ i prototype pollutiona). Primljena poveznica traži vašu potvrdu prije uvoza.
- Ne traži nikakva dopuštenja preglednika (kamera, lokacija, obavijesti itd.). Dijeljenje poveznica koristi međuspremnik samo na vašu radnju.
- Aplikacija nije instalirljiv PWA: nema service worker; radi izvan mreže samo ako spremite datoteku ili je preglednik drži u kešu.

## Ograničenja i upozorenja

- **Izmišljena simulacija.** Rezultati, golovi, kartoni i statistika su slučajni. Nisu stvarni rezultati turnira i nisu prognoze. Vrijednosti u „Seriji“ odražavaju odabrane subjektivne jakosti, a ne stvarne vjerojatnosti.
- **Stvarni igrači.** Imena igrača koriste se samo kao oznake; golovi, kartoni i suspenzije koji im se pripisuju izmišljeni su. Sastavi u aplikaciji nisu službeni i nisu provjereni.
- **Pojednostavljeni model.** Od v7.4 prosjek modela iznosi ≈2,7 golova po utakmici (izmjereno na 300 simulacija: 2,69, uključujući produžetke; na nedavnim svjetskim prvenstvima ≈2,6–2,8); prije je bio ≈3,7. Stare simulacije ostaju označene u aplikaciji, a „Ponovi“ ih točno reproducira njihovim vlastitim modelom. Nema ozljeda, forme ni stvarnih sastava; jedanaesterci, slobodni udarci, autogolovi i produžeci imaju fiksne postotke.
- **Kalendar.** Skupine odgovaraju stvarnom ždrijebu (provjereno na stranici turnira na Wikipediji). Datumi, stadioni i vremena (ET) potječu iz javnih kalendara trećih strana (jedan za skupine, drugi za šesnaestinu finala, treći za osminu finala do finala); vremena od osmine finala nadalje potječu iz početne verzije aplikacije i nisu neovisno potvrđena. Moguće su pogreške.
- **Treća mjesta (Prilog C).** Tablica od 495 kombinacija prepisana je s Wikipedije (uključujući njezino zrcalo) i automatski validirana: potpunost, prihvatljive skupine za svaku utakmicu, podudaranje s dokumentiranim stvarnim slučajem (redak 67). Nije uspoređena redak po redak sa službenim PDF-om FIFA-e.
- **Pravila za izjednačenje.** Kod potpunog izjednačenja izvlači se ždrijeb sa seedom simulacije; FIFA-ina ljestvica se ne koristi.
- **Seed.** Generator mulberry32 ima 32-bitni seed: ponovljiv, ali ne kriptografski. Identično ponavljanje pretpostavlja isti mehanizam; simulacije stvorene ranijim verzijama (označene u aplikaciji) koristile su približni nokaut ždrijeb i ne reproduciraju se točno.
- Nije povezan s FIFA-om; „FIFA“, „World Cup“ i nazivi momčadi, stadiona i igrača pripadaju svojim vlasnicima i koriste se samo opisno.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; ne treba poslužitelj ni internet. Poveznice za dijeljenje koriste adresu otvorene datoteke (na `file://` mogu biti duge i neupotrebljive u drugim preglednicima).

## Licenca

MIT — vidi datoteku `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Neslužbeni, izmišljeni simulator formata Svjetskog prvenstva FIFA-e 2026. (48 momčadi, 104 utakmice) u jednoj HTML datoteci koja radi izvan mreže. Svi rezultati, strijelci, kartoni i statistika slučajni su izlaz jednostavnog Poissonova modela sa subjektivnim jakostima momčadi; nisu stvarni rezultati ni prognoze, a imena igrača samo su oznake. Implementirana su pravila za izjednačenje u skupinama, službeni nokaut ždrijeb i raspodjela trećeplasiranih (tablica iz Priloga C, prepisana iz javnih izvora); uvozi i dijeljene poveznice strogo se validiraju. Bez mrežnih zahtjeva, bez telemetrije; podaci ostaju u localStorageu. Nije povezan s FIFA-om.

## Povijest / Popis promjena

### 7.6.6 — 2026-10-23

- Pristupačnost: gumb „Kopiraj sažetak“ više nema aria-label koji se razlikuje od vidljivog teksta (WCAG 2.5.3 label in name) na jezicima koji nisu rumunjski; objašnjenje ostaje kao title; CSP hash ponovno izračunat.

### 7.6.5 — 2026-10-23
- Ključevi pohrane sada nose prefiks aplikacije (`cupa-mondiala-2026.*`); postojeći podaci (povijest, jakosti, predlošci, jezik, postavke) automatski se migriraju pri pokretanju, a stare kopije `.fff.json` i dalje se mogu uvesti.
- fff-kit 1.2.0: ispravljena pohrana bez prefiksa
- Izvorni alert/confirm/prompt zamijenjeni pristupačnim, prevedenim dijalozima FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: površine za dodir i najmanja veličina teksta; površine za dodir/tekst ispravljeni

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 7.6.1 — 2026-10-22
- Pristupačnost i mobilni uređaji: blokirajući dijalozi preglednika (upozorenja, potvrde, tekstualni upiti) zamijenjeni su neblokirajućim obavijestima i prevedenim modalnim dijalozima (8 jezika), uključujući rezervno rješenje s međuspremnikom za sažetak i poveznicu za dijeljenje.
- Mobilni uređaji: tekst je na uskim zaslonima najmanje 12 px, a sažetak obavijesti o fikciji ima veću površinu za dodir.
- Tehnička oznaka sada navodi 8 jezika sučelja (statične opcije u odabiru jezika).

### 7.5.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. (v7.4.1)
- 7.4.1 — 2026-10-12: u aplikaciji se prikazuju verzija i datum zadnjeg ažuriranja

### 11. listopada 2026. (v7.4)
- Model golova je rekalibriran: Poissonovi intenziteti skalirani su s 0,72, s ≈3,7 na ≈2,7 gola/utakmici (prikazane vjerojatnosti koriste isto skaliranje).
- Svaka simulacija sada ima polje `gm` (model golova); one stvorene ranije (nedostaje `gm`) prikazuju se s napomenom, a „Ponovi“ ih identično reproducira sa starim modelom (provjereno: isti seed, isti rezultati kao u v7.3). Izvoz/uvoz čuva `gm`.

### 11. listopada 2026. (v7.3)
- Kopirljiv sažetak simulacije (prvak, drugoplasirani, trećeplasirani, najbolji strijelac) u banerima „Skupine“ i „Finala“.
- CSP: `script-src` na SHA-256 hash, bez `'unsafe-inline'`.

### 11. listopada 2026. (v7.2)
- Traka upozorenja i ploča s kontrolama sada su orijentiri (`section` s nazivom): axe 0 povreda, uključujući `region`.
- Popis „Nametni“ grupiran je po skupinama (A–L) umjesto plošnog bloka od 48 unosa; bez ponavljajućeg prefiksa „⚡“.
- Na zaslonima ≤520 px zaglavlje i upozorenje su kompaktniji, a ploča s kontrolama je jedan vodoravno pomičan redak (zauzima mnogo manje zaslona).
- Dijagram nokaut ždrijeba može se fokusirati tipkovnicom; verzija v7.2.
