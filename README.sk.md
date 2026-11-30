# Simulátor majstrovstiev sveta 2026 (neoficiálny)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 8.4.1 (predchádzajúca: v8.3.7) · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (nepotrebuje sieť; všetky údaje vrátane archívu skutočných výsledkov sú v jedinom súbore)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fiktívny simulátor majstrovstiev sveta 2026 (48 tímov, 104 zápasov) v jedinom súbore HTML, bez servera a bez účtu. **Nie je spojený s FIFA a nie je predpoveďou. Výsledky simulátora sú vymyslené; samostatná karta „Skutočný archív“ (v8.1.0) obsahuje overené skutočné výsledky turnaja, jasne označené ✅ REAL.**

**Živá aplikácia:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Screenshot](screenshot.en.png)

## Čo to je

Simulačná hra/experiment: aplikácia náhodne vygeneruje kompletný turnaj (skupiny, tretie miesta, šestnásťfinále, osemfinále, štvrťfinále, semifinále, zápas o tretie miesto a finále) s výsledkami, strelcami s minútou, kartami, trestami a štatistikami zápasov. Formát (12 skupín po 4, prví dvaja plus 8 najlepších tímov na treťom mieste, 32 tímov vo vyraďovacej fáze) a skupiny zodpovedajú skutočnému turnaju od 11. júna do 19. júla 2026; **výsledky sú vymyslené jednoduchým modelom** (subjektívna sila 1–5 pre každý tím, góly podľa Poissonovho rozdelenia, seed). Skutočný turnaj sa skončil; nič v aplikácii nezodpovedá tomu, čo sa naozaj odohralo na ihrisku.

## Skutočný archív (v8.1.0)

Skutočný turnaj sa skončil 19. júla 2026 (Španielsko porazilo Argentínu 1:0 po predĺžení na štadióne MetLife; Ferran Torres, 106.; Anglicko porazilo Francúzsko 6:4 v zápase o tretie miesto). Karta **📖 Skutočný archív** zobrazuje skutočné tabuľky skupín (vypočítané zo 72 skóre zo skupín), skutočné zápasy od šestnásťfinále po finále, dátum a zdroje, označené ✅ REAL; každá iná karta zostáva FIKTÍVNOU simuláciou „čo keby“ a archív porovnáva skutočného víťaza s vašou aktuálnou simuláciou. Overené na webe 2026-10-27: skóre a tabuľky skupín zo stránok Wikipédie „2026 FIFA World Cup Group A–L“ a CBS Sports; výsledky vyraďovacej fázy z worldcupmatchtime.com, krížovo overené s Wikipédiou a tlačovými správami. **Skupina F sa opiera iba o jeden zdroj (CBS Sports) a je označená „na overenie“.** Strelci, karty a štatistiky zápasov skutočného turnaja nie sú zahrnuté. Texty rozhrania archívu existujú v rumunčine a angličtine; ostatných 6 jazykov zobrazuje anglický text (nie je overený rodenými hovorcami).

Aktualizácia 8.3.0: **režim archívu** — od 20. júla 2026 (skutočné finále bolo 19. júla) sa stránka otvorí na karte „Skutočný archív“ (skutočné výsledky); banner ponúka „Otvoriť simulátor“ a „Späť do archívu“, voľba sa zapamätá a `?mode=sim` vynúti simulátor. Nevymýšľajú sa žiadne výsledky: archív používa údaje, ktoré už sú v stránke.

Aktualizácia 8.2.0: skupina F je teraz potvrdená viacerými zdrojmi (skóre a konečná tabuľka štyrmi; dátumy zápasov a štadióny 2–3 zdrojmi) a jej šesť zápasov zobrazuje dátum a štadión. Dátumy/štadióny, strelci a karty ostatných skupín sa stále nezobrazujú (nepotvrdené 2+ zdrojmi).

## Funkcie

- **Viac turnajov (v8.0.0):** v režime Dávka spustite 10–5000 turnajov (voliteľný reprodukovateľný seed) a pre každý tím uvidíte percento turnajov, v ktorých sa dostal do šestnásťfinále, osemfinále, štvrťfinále, semifinále, finále a získal titul, s 95 % výberovou odchýlkou. Používa predvolené hodnoty alebo hodnoty z editora síl. Výslovne FIKTÍVNE — nie je to predpoveď; export do CSV a kopírovanie top 10.
Overené v kóde a v prehliadači (headless Chromium):
- Kompletná simulácia jedným kliknutím (tlačidlo „Spustiť“ alebo kláves R) so zobrazeným seedom; „Prehrať znova“ z histórie zopakuje tú istú simuláciu (rovnaký seed a rovnaké sily).
- „Vynútiť“: vyberiete tím, ktorý musí vyhrať simulovaný turnaj (dostane bonus k sile a jeho výsledky vo vyraďovacej fáze sa upravia). Je to scenár „čo keby“ bez štatistickej hodnoty.
- Zhrnutie aktuálnej simulácie (víťaz, druhý, tretí, najlepší strelec) v banneri „Skupiny“ a „Finále“ s tlačidlom „📋 Kopírovať zhrnutie“: skopíruje obyčajný text, ktorý uvádza, že simulácia je fiktívna (adresa stránky sa pridá, iba ak sa stránka sprístupňuje cez http/https).
- Skupiny s tabuľkami a pravidlami pri rovnosti (body, vzájomné zápasy, gólový rozdiel, góly, fair play zo simulovaných kariet, potom žreb so seedom), poradie tretích miest, vyraďovacia pavúk s oficiálnym číslovaním zápasov (M73–M104) a SVG diagramom.
- Rozdelenie tretích miest do šestnásťfinále podľa tabuľky 495 kombinácií (príloha C predpisov), prepísanej z verejných zdrojov (pozri „Limity“).
- Strelci s minútou (vrátane predĺženia, penalty, priameho kopu, vlastného gólu), žlté/červené karty, tresty (2 žlté = 1 zápas; červená = 1 zápas; žlté karty sa vynulujú po skupinách a po štvrťfinále), poradie najlepších strelcov.
- Pravdepodobnosti zobrazené pri zápasoch vyraďovacej fázy: vypočítané z toho istého Poissonovho modelu, aký používa simulácia (nie sú to predpovede).
- História (najviac 50 simulácií, v prehliadači) s filtrovaním, štítkami, porovnaním 2–4 simulácií, súhrnnými štatistikami, štatistikami podľa tímov a vzájomných zápasov a štatistikami podľa štadiónov.
- Dávka: 50 / 200 / 500 / 1000 simulácií; zobrazuje frekvencie modelu (nie skutočné pravdepodobnosti turnaja).
- Editor síl (1–5 pre každý tím) s predvoľbami a vlastnými predvoľbami uloženými lokálne.
- Export / import histórie vo formáte JSON; odkaz na zdieľanie `#s=…` (simulácia skomprimovaná do adresy).
- Časy zápasov v ET a v rumunskom čase (ET + 7 hodín), kompaktný režim, úspechy, tlač, klávesové skratky (dajú sa vypnúť v sprievodcovi).

## Ako používať

1. Otvorte stránku; pri prvom načítaní sa automaticky vygeneruje simulácia.
2. Stlačte „🎲 Spustiť“ (alebo R) pre novú; voliteľne najprv vyberte tím v časti „Vynútiť“.
3. Prechádzajte fázy na paneli kariet: Skupiny, 3. miesto, R32, Osemfinále, Štvrťfinále, Semifinále, Finále.
4. V „Histórii“ môžete simulácie prezerať, opakovať (Prehrať znova), označovať štítkami, zdieľať (🔗 Zdieľať), porovnávať alebo mazať.
5. V „Dávke“ vyberte počet simulácií a prečítajte si frekvencie výsledkov.
6. „🎚️ Sily“ otvorí editor síl; zmeny ovplyvnia budúce simulácie.
7. „⬇️ Exportovať“ uloží históriu do súboru JSON; „⬆️ Importovať“ ju znova načíta.
8. Kláves „?“ otvorí sprievodcu so skratkami; Esc zatvára okná.

## Súkromie a sieť

- Nevykonávajú sa žiadne sieťové požiadavky: v kóde som nenašiel žiadne externé `fetch`, XHR, WebSocket, skripty, písma, obrázky ani iframe. Stránka obsahuje politiku CSP (`connect-src 'none'`, `default-src 'none'`), ktorá ich blokuje; jediná URL v súbore je menný priestor SVG, ku ktorému sa nepristupuje.
- Kontaktované externé servery: **žiadne**. Nie je tu telemetria, účet ani cookies.
- Lokálne úložisko (`localStorage`, kľúče s predponou `cupa-mondiala-2026.`): história simulácií, vlastné sily a predvoľby, navštívené karty, kompaktný režim, nastavenie skratiek a niekoľko značiek úspechov. Ak je `localStorage` zablokované (napríklad v súkromnom režime), aplikácia funguje a história zostane len v relácii. Ak sa miesto zaplní, najstaršie simulácie sa odstránia a budete na to upozornení.
- Poznámka: na GitHub Pages zdieľajú všetky stránky `chiuta.github.io/...` rovnaké `localStorage` (rovnaký pôvod); kľúče tejto aplikácie majú predponu, ale iné stránky v tej istej doméne by ich mohli čítať alebo meniť.
- Odkazy `#s=…` a importované súbory JSON sa považujú za nedôveryhodné údaje: obmedzené veľkosti (aj po dekompresii), prísne overené JSON, polia znovu zostavené z povolených hodnôt a zobrazené ako text (ochrana proti XSS, „zip bombám“ a prototype pollution). Prijatý odkaz si pred importom vyžiada vaše potvrdenie.
- Nežiada o žiadne povolenia prehliadača (kamera, poloha, upozornenia atď.). Zdieľanie odkazov používa schránku iba na vašu akciu.
- Aplikácia nie je inštalovateľná PWA: nemá service worker; offline funguje, iba ak súbor uložíte alebo ho prehliadač ponechá v cache.

## Limity a upozornenia

- **Fiktívna simulácia.** Skóre, góly, karty a štatistiky sú náhodné. Nie sú to skutočné výsledky turnaja ani predpovede. Hodnoty v „Dávke“ odrážajú zvolené subjektívne sily, nie skutočné pravdepodobnosti.
- **Skutoční hráči.** Mená hráčov sa používajú iba ako označenia; góly, karty a tresty, ktoré sa im pripisujú, sú vymyslené. Súpisky v aplikácii nie sú oficiálne a neboli overené.
- **Zjednodušený model.** Od v7.4 je priemer modelu ≈2,7 gólu na zápas (zmerané na 300 simuláciách: 2,69 vrátane predĺženia; na posledných majstrovstvách sveta ≈2,6–2,8); predtým to bolo ≈3,7. Staré simulácie zostávajú v aplikácii označené a „Prehrať znova“ ich presne reprodukuje s ich vlastným modelom. Nie sú tu zranenia, forma ani skutočné súpisky; penalty, priame kopy, vlastné góly a predĺženia majú pevné percentá.
- **Kalendár.** Skupiny zodpovedajú skutočnému žrebovaniu (overené na stránke turnaja vo Wikipédii). Dátumy, štadióny a časy (ET) pochádzajú z verejných kalendárov tretích strán (jeden pre skupiny, ďalší pre šestnásťfinále, ďalší pre osemfinále až finále); časy od osemfinále sú z úvodnej verzie aplikácie a neboli nezávisle potvrdené. Môžu sa vyskytnúť chyby.
- **Tretie miesta (príloha C).** Tabuľka 495 kombinácií bola prepísaná z Wikipédie (vrátane jej zrkadla) a automaticky overená: úplnosť, vhodné skupiny pre každý zápas, zhoda zo zdokumentovaným skutočným prípadom (riadok 67). Nebola porovnaná riadok po riadku s oficiálnym PDF FIFA.
- **Rozhodovanie pri rovnosti.** Pri úplnej rovnosti sa žrebuje so seedom simulácie; rebríček FIFA sa nepoužíva.
- **Seed.** Generátor mulberry32 má 32-bitový seed: reprodukovateľný, ale nie kryptografický. Identické opakovanie predpokladá rovnaký engine; simulácie vytvorené staršími verziami (označené v aplikácii) používali približný vyraďovací pavúk a presne sa nereprodukujú.
- Nie je spojený s FIFA; „FIFA“, „World Cup“ a názvy tímov, štadiónov a hráčov patria ich vlastníkom a používajú sa iba opisne.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; nepotrebuje server ani internet. Odkazy na zdieľanie používajú adresu otvoreného súboru (na `file://` môžu byť dlhé a v iných prehliadačoch nepoužiteľné).

## Licencia

MIT — pozri súbor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Neoficiálny, fiktívny simulátor formátu majstrovstiev sveta FIFA 2026 (48 tímov, 104 zápasov) v jednom offline súbore HTML. Všetky skóre, strelci, karty a štatistiky sú náhodným výstupom jednoduchého Poissonovho modelu so subjektívnymi silami tímov; nie sú to skutočné výsledky ani predpovede a mená hráčov sú iba označenia. Sú implementované pravidlá pri rovnosti v skupinách, oficiálny vyraďovací pavúk a rozdelenie tretích miest (tabuľka z prílohy C, prepísaná z verejných zdrojov); importy a zdieľané odkazy sa prísne overujú. Žiadne sieťové požiadavky, žiadna telemetria; údaje zostávajú v localStorage. Nie je spojený s FIFA.

## História / Zoznam zmien

### 7.6.6 — 2026-10-23

- Prístupnosť: tlačidlo „Kopírovať zhrnutie“ už nemá aria-label, ktorý sa líši od viditeľného textu (WCAG 2.5.3 label in name) v iných jazykoch než rumunčine; vysvetlenie zostáva ako title; hash CSP prepočítaný.

### 7.6.5 — 2026-10-23
- Kľúče úložiska teraz nesú predponu aplikácie (`cupa-mondiala-2026.*`); existujúce údaje (história, sily, predvoľby, jazyk, nastavenia) sa pri spustení automaticky migrujú a staré kópie `.fff.json` je stále možné importovať.
- fff-kit 1.2.0: opravené úložisko bez predpony
- Natívne alert/confirm/prompt nahradené prístupnými, preloženými dialógmi FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 7.6.1 — 2026-10-22
- Prístupnosť a mobil: blokujúce dialógy prehliadača (upozornenia, potvrdenia, textové výzvy) sú nahradené neblokujúcimi oznámeniami a preloženými modálnymi dialógmi (8 jazykov), vrátane náhradného riešenia schránky pre zhrnutie a odkaz na zdieľanie.
- Mobil: text má na úzkych obrazovkách aspoň 12 px a zhrnutie upozornenia na fikciu má väčšiu dotykovú plochu.
- Technický štítok teraz uvádza 8 jazykov rozhrania (statické možnosti vo výbere jazyka).

### 7.5.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. októbra 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026 (v7.4)
- Model gólov bol prekalibrovaný: Poissonove intenzity sú škálované 0,72, z ≈3,7 na ≈2,7 gólu na zápas (zobrazené pravdepodobnosti používajú rovnaké škálovanie).
- Každá simulácia má teraz pole `gm` (model gólov); tie vytvorené skôr (chýbajúce `gm`) sa zobrazujú s poznámkou a „Prehrať znova“ ich identicky reprodukuje so starým modelom (overené: rovnaký seed, rovnaké skóre ako vo v7.3). Export/import zachováva `gm`.

### 11. októbra 2026 (v7.3)
- Kopírovateľné zhrnutie simulácie (víťaz, druhý, tretí, najlepší strelec) v banneroch „Skupiny“ a „Finále“.
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`.

### 11. októbra 2026 (v7.2)
- Panel upozornenia a panel ovládacích prvkov sú teraz landmarky (`section` s názvom): axe 0 porušení, vrátane `region`.
- Zoznam „Vynútiť“ je zoskupený podľa skupín (A–L) namiesto plochého bloku 48 položiek; bez opakovanej predpony „⚡“.
- Na obrazovkách ≤520 px sú hlavička a upozornenie kompaktnejšie a panel ovládacích prvkov je jediný vodorovne posuvný riadok (zaberá oveľa menej miesta na obrazovke).
- Diagram vyraďovacieho pavúka je ovládateľný klávesnicou; verzia v7.2.
