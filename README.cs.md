# Simulátor mistrovství světa 2026 (neoficiální)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 8.4.1 (předchozí: v8.3.7) · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně (není potřeba síť; všechna data, včetně archivu skutečných výsledků, jsou uvnitř jediného souboru)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fiktivní simulátor mistrovství světa 2026 (48 týmů, 104 zápasů) v jediném souboru HTML, bez serveru a bez účtu. **Není nijak spojen s FIFA a není předpovědí. Výsledky simulátoru jsou smyšlené; samostatná záložka „Skutečný archiv“ (v8.1.0) obsahuje ověřené skutečné výsledky turnaje, jasně označené ✅ SKUTEČNÉ.**

**Živá aplikace:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Simulační hra/experiment: aplikace náhodně vygeneruje celý turnaj (skupiny, třetí místa, šestnáctifinále, osmifinále, čtvrtfinále, semifinále, zápas o třetí místo a finále) s výsledky, střelci s minutou, kartami, distancemi a statistikami zápasů. Formát (12 skupin po 4, první dva týmy plus nejlepších 8 týmů na třetím místě, 32 týmů ve vyřazovací fázi) a skupiny odpovídají skutečnému turnaji od 11. června do 19. července 2026; **výsledky jsou vymyšleny jednoduchým modelem** (subjektivní síla 1–5 pro každý tým, góly podle Poissonova rozdělení, seed). Skutečný turnaj skončil; nic v aplikaci neodráží to, co se doopravdy stalo na hřišti.

## Skutečný archiv (v8.1.0)

Skutečný turnaj skončil 19. července 2026 (Španělsko porazilo Argentinu 1:0 po prodloužení na stadionu MetLife; Ferran Torres, 106.; Anglie porazila Francii 6:4 v zápase o třetí místo). Záložka **📖 Skutečný archiv** zobrazuje skutečné tabulky skupin (vypočtené z 72 skóre ve skupinách), skutečný průběh od šestnáctifinále až po finále, datum a zdroje, označené ✅ SKUTEČNÉ; všechny ostatní záložky zůstávají FIKTIVNÍ simulací „co kdyby“ a archiv porovnává skutečného šampiona s vaší aktuální simulací. Ověřeno na webu dne 27. 10. 2026: skóre a tabulky skupin ze stránek Wikipedie „2026 FIFA World Cup Group A–L“ a z CBS Sports; výsledky vyřazovací fáze z worldcupmatchtime.com, ověřené podle Wikipedie a tiskových zpráv. **Skupina F stojí na jediném zdroji (CBS Sports) a je označena „k ověření“.** Střelci, karty a statistiky zápasů skutečného turnaje nejsou zahrnuty. Texty rozhraní archivu existují v rumunštině a angličtině; ostatních 6 jazyků zobrazuje anglický text (nebylo ověřeno rodilými mluvčími).

Aktualizace 8.3.0: **režim archivu** — od 20. července 2026 (skutečné finále se hrálo 19. července) se stránka otevře na záložce „Skutečný archiv“ (skutečné výsledky); banner nabízí „Otevřít simulátor“ a „Zpět do archivu“, volba se zapamatuje a `?mode=sim` vynutí simulátor. Žádné výsledky nejsou vymyšleny: archiv používá data, která už na stránce jsou.

Aktualizace 8.2.0: skupina F je nyní potvrzena několika zdroji (skóre a konečná tabulka čtyřmi; data zápasů a stadiony 2–3 zdroji) a jejích šest zápasů zobrazuje datum a stadion. Data/stadiony, střelci a karty ostatních skupin se stále nezobrazují (nejsou potvrzeny alespoň 2 zdroji).

## Funkce

- **Vícenásobný turnaj (v8.0.0):** v režimu Dávka spusťte 10–5000 turnajů (volitelný reprodukovatelný seed) a u každého týmu uvidíte procento turnajů, v nichž došel do šestnáctifinále, osmifinále, čtvrtfinále, semifinále, finále a získal titul, s 95% výběrovou odchylkou. Používá výchozí hodnoty nebo hodnoty z Editoru síly. Výslovně FIKTIVNÍ — není to předpověď; export do CSV a zkopírování top 10.
Ověřeno v kódu a v prohlížeči (headless Chromium):
- Úplná simulace jedním kliknutím (tlačítko „Spustit“ nebo klávesa R) se zobrazeným seedem; „Přehrát znovu“ z historie zopakuje stejnou simulaci (stejný seed a stejné síly).
- „Vynutit“: vyberete tým, který musí vyhrát simulovaný turnaj (dostane bonus k síle a jeho výsledky ve vyřazovací fázi se upraví). Je to scénář „co kdyby“, bez statistické hodnoty.
- Souhrn aktuální simulace (šampion, finalista, třetí místo, nejlepší střelec) v bannerech „Skupiny“ a „Finále“ s tlačítkem „📋 Kopírovat souhrn“: zkopíruje prostý text, který uvádí, že simulace je fiktivní (adresa stránky se přidá, jen když je stránka servírována přes http/https).
- Skupiny s tabulkami a pravidly pro rozhodování shodných bodů (body, vzájemné zápasy, brankový rozdíl, góly, fair play ze simulovaných karet, poté los se seedem), pořadí týmů na třetích místech, vyřazovací pavouk s oficiálním číslováním zápasů (M73–M104) a diagram SVG.
- Přiřazení týmů na třetích místech v šestnáctifinále podle tabulky 495 kombinací (příloha C předpisů), přepsané z veřejných zdrojů (viz „Omezení“).
- Střelci s minutou (včetně prodloužení, penalty, přímého kopu, vlastního gólu), žluté/červené karty, distance (2 žluté = 1 zápas; červená = 1 zápas; žluté karty se po skupinách a po čtvrtfinále ruší), pořadí nejlepších střelců.
- Pravděpodobnosti zobrazené u zápasů vyřazovací fáze: vypočtené ze stejného Poissonova modelu, který používá simulace (nejsou to předpovědi).
- Historie (maximálně 50 simulací, v prohlížeči) s filtrováním, štítky, porovnáním 2–4 simulací, souhrnnými statistikami, statistikami podle týmů a přímých soubojů a statistikami podle stadionů.
- Dávka: 50 / 200 / 500 / 1000 simulací; zobrazuje frekvence modelu (nikoli skutečné pravděpodobnosti turnaje).
- Editor síly (1–5 pro každý tým) s předvolbami a vlastními předvolbami uloženými lokálně.
- Export / import historie ve formátu JSON; sdílecí odkaz `#s=…` (simulace komprimovaná do adresy).
- Časy zápasů v ET a v rumunském čase (ET + 7 hodin), kompaktní režim, úspěchy, tisk, klávesové zkratky (lze vypnout v průvodci).

## Jak používat

1. Otevřete stránku; při prvním načtení se simulace vygeneruje automaticky.
2. Stisknutím „🎲 Spustit“ (nebo R) vytvoříte novou; volitelně nejprve vyberte tým v části „Vynutit“.
3. Procházejte fáze na liště záložek: Skupiny, 3. místo, 1/16, Osmifinále, Čtvrtfinále, Semifinále, Finále.
4. V „Historii“ můžete simulace zobrazit, zopakovat (Přehrát znovu), označit štítkem, sdílet (🔗 Sdílet), porovnat nebo smazat.
5. V „Dávce“ zvolte počet simulací a přečtěte si frekvence výsledků.
6. „🎚️ Síly“ otevře editor sil; změny ovlivní budoucí simulace.
7. „⬇️ Exportovat“ uloží historii do souboru JSON; „⬆️ Importovat“ ji znovu načte.
8. Klávesa „?“ otevře průvodce se zkratkami; Esc zavře okna.

## Soukromí a síť

- Neprobíhají žádné síťové požadavky: v kódu jsem nenašel žádný externí `fetch`, XHR, WebSocket, skripty, písma, obrázky ani iframy. Stránka obsahuje politiku CSP (`connect-src 'none'`, `default-src 'none'`), která je blokuje; jediná adresa URL v souboru je jmenný prostor SVG, ke kterému se nepřistupuje.
- Kontaktované externí servery: **žádné**. Neexistuje telemetrie, účet ani cookies.
- Lokální úložiště (`localStorage`, klíče s předponou `cupa-mondiala-2026.`): historie simulací, vlastní síly a předvolby, navštívené záložky, kompaktní režim, nastavení zkratek a několik značek úspěchů. Pokud je `localStorage` zablokováno (například v anonymním režimu), aplikace funguje a historie zůstává jen v relaci. Pokud se místo zaplní, nejstarší simulace se odstraní a budete upozorněni.
- Poznámka: na GitHub Pages sdílejí všechny stránky `chiuta.github.io/...` stejné `localStorage` (stejný původ); klíče této aplikace mají předponu, ale jiné stránky ve stejné doméně by je mohly číst nebo měnit.
- Odkazy `#s=…` a importované soubory JSON jsou považovány za nedůvěryhodná data: omezené velikosti (i po dekompresi), přísně ověřený JSON, pole znovu sestavená z povolených hodnot a zobrazovaná jako text (ochrana proti XSS, „zip bombám“ a prototype pollution). Přijatý odkaz před importem žádá o vaše potvrzení.
- Nežádá o žádná oprávnění prohlížeče (kamera, poloha, oznámení atd.). Sdílení odkazu používá schránku jen na vaši akci.
- Aplikace není instalovatelná PWA: nemá service worker; offline funguje, jen pokud soubor uložíte nebo jej prohlížeč drží v mezipaměti.

## Omezení a upozornění

- **Fiktivní simulace.** Skóre, góly, karty a statistiky jsou náhodné. Nejsou to skutečné výsledky turnaje ani předpovědi. Hodnoty v „Dávce“ odrážejí zvolené subjektivní síly, nikoli skutečné pravděpodobnosti.
- **Skuteční hráči.** Jména hráčů se používají jen jako označení; góly, karty a distance, které jsou jim přisouzeny, jsou vymyšlené. Soupisky v aplikaci nejsou oficiální a nebyly ověřeny.
- **Zjednodušený model.** Od v7.4 je průměr modelu ≈2,7 gólu na zápas (změřeno na 300 simulacích: 2,69, včetně prodloužení; na posledních mistrovstvích světa ≈2,6–2,8); dříve to bylo ≈3,7. Staré simulace zůstávají v aplikaci označeny a „Přehrát znovu“ je přesně reprodukuje s jejich vlastním modelem. Nejsou zahrnuta zranění, forma ani skutečné soupisky; penalty, přímé kopy, vlastní góly a prodloužení mají pevná procenta.
- **Kalendář.** Skupiny odpovídají skutečnému losování (ověřeno na stránce turnaje na Wikipedii). Data, stadiony a časy (ET) pocházejí z veřejných kalendářů třetích stran (jeden pro skupiny, další pro šestnáctifinále, další pro osmifinále až finále); časy od osmifinále dále jsou ty z úvodní verze aplikace a nebyly nezávisle potvrzeny. Mohou se vyskytnout chyby.
- **Třetí místa (příloha C).** Tabulka 495 kombinací byla přepsána z Wikipedie (včetně její zrcadlové kopie) a automaticky ověřena: úplnost, vhodné skupiny pro každý zápas, shoda s zdokumentovaným skutečným případem (řádek 67). Nebyla porovnána řádek po řádku s oficiálním PDF od FIFA.
- **Rozhodování shodných výsledků.** Při úplné shodě se losuje se seedem simulace; žebříček FIFA se nepoužívá.
- **Seed.** Generátor mulberry32 má 32bitový seed: reprodukovatelný, ale ne kryptografický. Totožné přehrání předpokládá stejný engine; simulace vytvořené dřívějšími verzemi (označené v aplikaci) používaly přibližný vyřazovací pavouk a nereprodukují se přesně.
- Není spojeno s FIFA; „FIFA“, „World Cup“ a názvy týmů, stadionů a hráčů patří jejich vlastníkům a používají se jen popisně.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; nepotřebuje server ani internet. Sdílecí odkazy používají adresu otevřeného souboru (na `file://` mohou být dlouhé a v jiných prohlížečích nepoužitelné).

## Licence

MIT — viz soubor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Neoficiální, fiktivní simulátor formátu mistrovství světa FIFA 2026 (48 týmů, 104 zápasů) v jediném offline souboru HTML. Všechna skóre, střelci, karty a statistiky jsou náhodným výstupem jednoduchého Poissonova modelu se subjektivními silami týmů; nejsou to skutečné výsledky ani předpovědi a jména hráčů jsou pouhá označení. Jsou implementována pravidla pro rozhodování shodných bodů ve skupinách, oficiální vyřazovací pavouk a přiřazení týmů na třetích místech (tabulka z přílohy C, přepsaná z veřejných zdrojů); importy a sdílené odkazy se přísně ověřují. Žádné síťové požadavky, žádná telemetrie; data zůstávají v localStorage. Není spojeno s FIFA.

## Historie / Seznam změn

### 7.6.6 — 2026-10-23

- Přístupnost: tlačítko „Kopírovat souhrn“ už nemá aria-label, který se liší od viditelného textu (WCAG 2.5.3 Label in Name), v jiných jazycích než rumunštině; vysvětlení zůstává jako title; hash CSP přepočítán.

### 7.6.5 — 2026-10-23
- Klíče úložiště nyní nesou předponu aplikace (`cupa-mondiala-2026.*`); existující data (historie, síly, předvolby, jazyk, nastavení) se při spuštění automaticky migrují a staré kopie `.fff.json` lze stále importovat.
- fff-kit 1.2.0: opraveno úložiště bez předpony
- Nativní alert/confirm/prompt nahrazeny přístupnými, přeloženými dialogy FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy/text opraveny

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 7.6.1 — 2026-10-22
- Přístupnost a mobilní zařízení: blokující dialogy prohlížeče (upozornění, potvrzení, textové výzvy) jsou nahrazeny neblokujícími oznámeními a přeloženými modálními dialogy (8 jazyků), včetně záložního řešení pro schránku u souhrnu a sdíleného odkazu.
- Mobilní zařízení: text má na úzkých obrazovkách alespoň 12 px a souhrn upozornění na fikci má větší dotykovou plochu.
- Technický štítek nyní uvádí 8 jazyků rozhraní (statické volby ve výběru jazyka).

### 7.5.0 — 2026-10-14
- Zálohování a označování dat (fff-kit).

### 12. října 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (v7.4)
- Model gólů byl překalibrován: intenzity Poissonova rozdělení jsou přeškálovány koeficientem 0,72, z ≈3,7 na ≈2,7 gólu na zápas (zobrazené pravděpodobnosti používají stejné přeškálování).
- Každá simulace má nyní pole `gm` (model gólů); dříve vytvořené (chybějící `gm`) se zobrazují s poznámkou a „Přehrát znovu“ je reprodukuje identicky se starým modelem (ověřeno: stejný seed, stejná skóre jako ve v7.3). Export/import zachovává `gm`.

### 11. října 2026 (v7.3)
- Kopírovatelný souhrn simulace (šampion, finalista, třetí místo, nejlepší střelec) v bannerech „Skupiny“ a „Finále“.
- CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`.

### 11. října 2026 (v7.2)
- Panel s upozorněním a panel ovládacích prvků jsou nyní landmarky (`section` s názvem): axe 0 porušení, včetně `region`.
- Seznam „Vynutit“ je seskupen podle skupin (A–L) místo plochého bloku 48 položek; bez opakované předpony „⚡“.
- Na obrazovkách ≤520 px jsou záhlaví a upozornění kompaktnější a panel ovládacích prvků je jediný vodorovně posouvatelný řádek (zabírá mnohem méně obrazovky).
- Diagram vyřazovacího pavouka je dostupný z klávesnice; verze v7.2.
