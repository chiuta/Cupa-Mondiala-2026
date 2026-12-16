# Symulator Mistrzostw Świata 2026 (nieoficjalny)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 8.4.1 (poprzednia: v8.3.7) · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilny · **Offline:** pełny (sieć nie jest potrzebna; wszystkie dane, w tym archiwum rzeczywistych wyników, znajdują się w jednym pliku)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Fikcyjny symulator Mistrzostw Świata 2026 (48 drużyn, 104 mecze) w jednym pliku HTML, bez serwera i bez konta. **Nie jest powiązany z FIFA i nie jest prognozą. Wyniki symulatora są zmyślone; osobna karta „Rzeczywiste archiwum” (v8.1.0) zawiera zweryfikowane, rzeczywiste wyniki turnieju, wyraźnie oznaczone ✅ RZECZYWISTE.**

**Aplikacja online:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Zrzut ekranu](screenshot.en.png)

## Czym to jest

Gra symulacyjna/eksperyment: aplikacja losowo generuje cały turniej (grupy, trzecie miejsca, 1/16 finału, 1/8 finału, ćwierćfinały, półfinały, mecz o trzecie miejsce i finał), z wynikami, strzelcami z minutą, kartkami, zawieszeniami i statystykami meczów. Format (12 grup po 4, dwie najlepsze drużyny plus 8 najlepszych drużyn z trzecich miejsc, 32 drużyny w fazie pucharowej) oraz grupy odpowiadają rzeczywistemu turniejowi od 11 czerwca do 19 lipca 2026; **wyniki są zmyślone przez prosty model** (subiektywna siła 1–5 dla każdej drużyny, gole według rozkładu Poissona, ziarno losowe). Rzeczywisty turniej dobiegł końca; nic w aplikacji nie odzwierciedla tego, co naprawdę wydarzyło się na boisku.

## Rzeczywiste archiwum (v8.1.0)

Rzeczywisty turniej zakończył się 19 lipca 2026 (Hiszpania pokonała Argentynę 1:0 po dogrywce na stadionie MetLife; Ferran Torres, 106'; Anglia pokonała Francję 6:4 w meczu o trzecie miejsce). Karta **📖 Rzeczywiste archiwum** pokazuje rzeczywiste tabele grup (obliczone na podstawie 72 wyników meczów grupowych), rzeczywisty przebieg od 1/16 finału do finału, datę i źródła, oznaczone ✅ RZECZYWISTE; wszystkie pozostałe karty pozostają FIKCYJNĄ symulacją „co by było, gdyby”, a archiwum porównuje rzeczywistego mistrza z Twoją bieżącą symulacją. Zweryfikowano w internecie dnia 27.10.2026: wyniki i tabele grup ze stron Wikipedii „2026 FIFA World Cup Group A–L” oraz z CBS Sports; wyniki fazy pucharowej z worldcupmatchtime.com, skonfrontowane z Wikipedią i doniesieniami prasowymi. **Grupa F opiera się na jednym źródle (CBS Sports) i jest oznaczona „do weryfikacji”.** Strzelcy, kartki i statystyki meczów rzeczywistego turnieju nie są uwzględnione. Teksty interfejsu archiwum istnieją po rumuńsku i angielsku; pozostałe 6 języków wyświetla tekst angielski (nie zweryfikowano natywnie).

Aktualizacja 8.3.0: **tryb archiwum** — od 20 lipca 2026 (rzeczywisty finał odbył się 19 lipca) strona otwiera się na karcie „Rzeczywiste archiwum” (rzeczywiste wyniki); baner oferuje „Otwórz symulator” i „Wróć do archiwum”, wybór jest zapamiętywany, a `?mode=sim` wymusza symulator. Żadne wyniki nie są zmyślane: archiwum korzysta z danych już obecnych na stronie.

Aktualizacja 8.2.0: grupa F jest teraz potwierdzona przez wiele źródeł (wyniki i tabela końcowa przez cztery; daty meczów i stadiony przez 2–3), a jej sześć meczów pokazuje datę i stadion. Daty/stadiony, strzelcy i kartki pozostałych grup nadal nie są wyświetlane (niepotwierdzone przez co najmniej 2 źródła).

## Funkcje

- **Wieloturniej (v8.0.0):** w trybie Wsad uruchom 10–5000 turniejów (opcjonalne powtarzalne ziarno) i zobacz dla każdej drużyny odsetek turniejów, w których dotarła do 1/16 finału, 1/8 finału, ćwierćfinałów, półfinałów, finału i zdobyła tytuł, z 95% marginesem próbkowania. Używa wartości domyślnych lub z Edytora sił. Wyraźnie FIKCYJNE — to nie prognoza; eksport do CSV i kopiowanie top 10.
Zweryfikowano w kodzie i w przeglądarce (headless Chromium):
- Pełna symulacja jednym kliknięciem (przycisk „Uruchom” lub klawisz R), z wyświetlonym ziarnem; „Powtórz” z historii odtwarza tę samą symulację (to samo ziarno i te same siły).
- „Wymuś”: wybierasz drużynę, która ma wygrać symulowany turniej (otrzymuje bonus do siły, a jej wyniki w fazie pucharowej są ustawiane). To scenariusz „co by było, gdyby”, bez wartości statystycznej.
- Podsumowanie bieżącej symulacji (mistrz, wicemistrz, trzecie miejsce, król strzelców) w banerze „Grupy” i „Finały”, z przyciskiem „📋 Kopiuj podsumowanie”: kopiuje zwykły tekst, który stwierdza, że symulacja jest fikcyjna (adres strony jest dodawany tylko wtedy, gdy strona jest serwowana przez http/https).
- Grupy z tabelami i kryteriami rozstrzygającymi (punkty, bezpośrednie spotkania, różnica bramek, bramki, fair play z symulowanych kartek, następnie losowanie z użyciem ziarna), ranking trzecich miejsc, drabinka pucharowa z oficjalną numeracją meczów (M73–M104) i diagram SVG.
- Przydział trzecich miejsc w 1/16 finału według tabeli 495 kombinacji (Załącznik C regulaminu), przepisanej z publicznych źródeł (zob. „Ograniczenia”).
- Strzelcy z minutą (w tym dogrywka, rzut karny, rzut wolny, gol samobójczy), żółte/czerwone kartki, zawieszenia (2 żółte = 1 mecz; czerwona = 1 mecz; żółte kartki są kasowane po grupach i po ćwierćfinałach), ranking strzelców.
- Prawdopodobieństwa pokazywane dla meczów fazy pucharowej: obliczone z tego samego modelu Poissona, którego używa symulacja (nie są prognozami).
- Historia (maksymalnie 50 symulacji, w przeglądarce) z filtrowaniem, etykietami, porównaniem 2–4 symulacji, statystykami zbiorczymi, statystykami dla drużyn i bezpośrednich pojedynków oraz statystykami dla stadionów.
- Wsad: 50 / 200 / 500 / 1000 symulacji; pokazuje częstości modelu (nie rzeczywiste prawdopodobieństwa turnieju).
- Edytor sił (1–5 dla każdej drużyny) z ustawieniami wstępnymi i własnymi ustawieniami zapisywanymi lokalnie.
- Eksport / import historii w formacie JSON; link do udostępniania `#s=…` (symulacja skompresowana w adresie).
- Godziny meczów w ET i w czasie rumuńskim (ET + 7 godzin), tryb kompaktowy, osiągnięcia, drukowanie, skróty klawiszowe (można wyłączyć w przewodniku).

## Jak korzystać

1. Otwórz stronę; przy pierwszym załadowaniu symulacja jest generowana automatycznie.
2. Naciśnij „🎲 Uruchom” (lub R), aby uzyskać nową; opcjonalnie najpierw wybierz drużynę w „Wymuś”.
3. Przeglądaj etapy na pasku kart: Grupy, 3. miejsce, 1/16, 1/8 finału, Ćwierćfinały, Półfinały, Finały.
4. W „Historii” możesz przeglądać, powtarzać (Powtórz), etykietować, udostępniać (🔗 Udostępnij), porównywać lub usuwać symulacje.
5. We „Wsadzie” wybierz liczbę symulacji i odczytaj częstości wyników.
6. „🎚️ Siły” otwiera edytor sił; zmiany wpływają na przyszłe symulacje.
7. „⬇️ Eksportuj” zapisuje historię do pliku JSON; „⬆️ Importuj” wczytuje ją ponownie.
8. Klawisz „?” otwiera przewodnik ze skrótami; Esc zamyka okna.

## Prywatność i sieć

- Nie ma żadnych żądań sieciowych: w kodzie nie znalazłem zewnętrznego `fetch`, XHR, WebSocket, skryptów, czcionek, obrazów ani ramek iframe. Strona zawiera politykę CSP (`connect-src 'none'`, `default-src 'none'`), która je blokuje; jedynym adresem URL w pliku jest przestrzeń nazw SVG, do której nie ma dostępu.
- Kontaktowane hosty zewnętrzne: **brak**. Nie ma telemetrii, konta ani plików cookie.
- Pamięć lokalna (`localStorage`, klucze z prefiksem `cupa-mondiala-2026.`): historia symulacji, własne siły i ustawienia, odwiedzone karty, tryb kompaktowy, ustawienie skrótów i kilka znaczników osiągnięć. Jeśli `localStorage` jest zablokowany (na przykład w trybie prywatnym), aplikacja działa, a historia pozostaje tylko w sesji. Jeśli miejsce się zapełni, najstarsze symulacje są usuwane i zostajesz o tym powiadomiony.
- Uwaga: na GitHub Pages wszystkie strony `chiuta.github.io/...` współdzielą ten sam `localStorage` (to samo pochodzenie); klucze tej aplikacji mają prefiks, ale inne strony w tej samej domenie mogłyby je odczytać lub zmienić.
- Linki `#s=…` i importowane pliki JSON są traktowane jako dane niezaufane: ograniczone rozmiary (także po dekompresji), ściśle walidowany JSON, pola odbudowywane z dozwolonych wartości i wyświetlane jako tekst (ochrona przed XSS, „zip bombami” i prototype pollution). Otrzymany link przed importem prosi o Twoje potwierdzenie.
- Nie żąda żadnych uprawnień przeglądarki (kamera, lokalizacja, powiadomienia itp.). Udostępnianie linku korzysta ze schowka tylko na Twoje polecenie.
- Aplikacja nie jest instalowalną PWA: nie ma service workera; działa offline tylko wtedy, gdy zapiszesz plik lub przeglądarka trzyma go w pamięci podręcznej.

## Ograniczenia i ostrzeżenia

- **Symulacja fikcyjna.** Wyniki, gole, kartki i statystyki są losowe. Nie są rzeczywistymi wynikami turnieju i nie są prognozami. Wartości we „Wsadzie” odzwierciedlają wybrane subiektywne siły, a nie rzeczywiste prawdopodobieństwa.
- **Prawdziwi piłkarze.** Nazwiska zawodników są używane tylko jako etykiety; przypisane im gole, kartki i zawieszenia są zmyślone. Kadry w aplikacji nie są oficjalne i nie zostały zweryfikowane.
- **Uproszczony model.** Od v7.4 średnia modelu wynosi ≈2,7 gola na mecz (zmierzona na 300 symulacjach: 2,69, wraz z dogrywką; na ostatnich mistrzostwach świata ≈2,6–2,8); wcześniej wynosiła ≈3,7. Stare symulacje pozostają oznaczone w aplikacji, a „Powtórz” odtwarza je dokładnie z ich własnym modelem. Nie uwzględniono kontuzji, formy ani rzeczywistych kadr; rzuty karne, rzuty wolne, gole samobójcze i dogrywka mają stałe procenty.
- **Kalendarz.** Grupy odpowiadają rzeczywistemu losowaniu (zweryfikowano na stronie turnieju w Wikipedii). Daty, stadiony i godziny (ET) pochodzą z publicznych kalendarzy stron trzecich (jeden dla grup, inny dla 1/16 finału, jeszcze inny dla 1/8 finału do finału); godziny od 1/8 finału wzwyż pochodzą z początkowej wersji aplikacji i nie zostały niezależnie potwierdzone. Mogą występować błędy.
- **Trzecie miejsca (Załącznik C).** Tabela 495 kombinacji została przepisana z Wikipedii (w tym z jej lustrzanej kopii) i automatycznie zwalidowana: kompletność, uprawnione grupy dla każdego meczu, zgodność z udokumentowanym rzeczywistym przypadkiem (wiersz 67). Nie została porównana wiersz po wierszu z oficjalnym plikiem PDF FIFA.
- **Kryteria rozstrzygające.** W przypadku całkowitego remisu losuje się z użyciem ziarna symulacji; ranking FIFA nie jest używany.
- **Ziarno.** Generator mulberry32 ma 32-bitowe ziarno: powtarzalne, ale niekryptograficzne. Identyczne powtórzenie zakłada ten sam silnik; symulacje utworzone we wcześniejszych wersjach (oznaczone w aplikacji) używały przybliżonej drabinki pucharowej i nie odtwarzają się dokładnie.
- Brak powiązania z FIFA; „FIFA”, „World Cup” oraz nazwy drużyn, stadionów i zawodników należą do ich właścicieli i są używane wyłącznie opisowo.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie potrzebuje serwera ani internetu. Linki do udostępniania używają adresu otwartego pliku (na `file://` mogą być długie i bezużyteczne w innych przeglądarkach).

## Licencja

MIT — zob. plik `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Nieoficjalny, fikcyjny symulator formatu Mistrzostw Świata FIFA 2026 (48 drużyn, 104 mecze) w jednym pliku HTML działającym offline. Wszystkie wyniki, strzelcy, kartki i statystyki są losowym wynikiem prostego modelu Poissona z subiektywnymi siłami drużyn; nie są rzeczywistymi wynikami ani prognozami, a nazwiska zawodników są jedynie etykietami. Zaimplementowano kryteria rozstrzygające w grupach, oficjalną drabinkę fazy pucharowej oraz przydział trzecich miejsc (tabela z Załącznika C, przepisana z publicznych źródeł); importy i udostępnione linki są ściśle walidowane. Brak żądań sieciowych, brak telemetrii; dane pozostają w localStorage. Brak powiązania z FIFA.

## Historia / Lista zmian

### 7.6.6 — 2026-10-23

- Dostępność: przycisk „Kopiuj podsumowanie” nie ma już atrybutu aria-label różniącego się od widocznego tekstu (WCAG 2.5.3 Label in Name) w językach innych niż rumuński; wyjaśnienie pozostaje jako title; hash CSP przeliczony.

### 7.6.5 — 2026-10-23
- Klucze pamięci mają teraz prefiks aplikacji (`cupa-mondiala-2026.*`); istniejące dane (historia, siły, ustawienia wstępne, język, ustawienia) są automatycznie migrowane przy uruchomieniu, a stare kopie `.fff.json` nadal można importować.
- fff-kit 1.2.0: naprawiono pamięć bez prefiksu
- Natywne alert/confirm/prompt zastąpiono dostępnymi, przetłumaczonymi oknami dialogowymi FFF.dialog (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; obszary dotykowe/tekst naprawione

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 7.6.1 — 2026-10-22
- Dostępność i urządzenia mobilne: blokujące okna dialogowe przeglądarki (alerty, potwierdzenia, monity tekstowe) zastąpiono nieblokującymi powiadomieniami i przetłumaczonymi oknami modalnymi (8 języków), w tym rozwiązaniem zastępczym dla schowka przy podsumowaniu i linku do udostępniania.
- Urządzenia mobilne: tekst ma co najmniej 12 px na wąskich ekranach, a podsumowanie ostrzeżenia o fikcji ma większy obszar dotykowy.
- Etykieta techniczna wymienia teraz 8 języków interfejsu (statyczne opcje w wyborze języka).

### 7.5.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (v7.4)
- Model goli został przekalibrowany: intensywności Poissona są przeskalowane przez 0,72, z ≈3,7 do ≈2,7 gola na mecz (wyświetlane prawdopodobieństwa używają tego samego skalowania).
- Każda symulacja ma teraz pole `gm` (model goli); te utworzone wcześniej (brak `gm`) są wyświetlane z adnotacją, a „Powtórz” odtwarza je identycznie ze starym modelem (zweryfikowano: to samo ziarno, te same wyniki co w v7.3). Eksport/import zachowuje `gm`.

### 11 października 2026 (v7.3)
- Kopiowalne podsumowanie symulacji (mistrz, wicemistrz, trzecie miejsce, król strzelców) w banerach „Grupy” i „Finały”.
- CSP: `script-src` na haszu SHA-256, bez `'unsafe-inline'`.

### 11 października 2026 (v7.2)
- Pasek ostrzeżenia i panel sterowania są teraz landmarkami (`section` z nazwą): axe 0 naruszeń, w tym `region`.
- Lista „Wymuś” jest pogrupowana według grup (A–L) zamiast płaskiego bloku 48 pozycji; bez powtarzanego prefiksu „⚡”.
- Na ekranach ≤520 px nagłówek i ostrzeżenie są bardziej zwarte, a panel sterowania to pojedynczy, przewijany poziomo wiersz (zajmuje znacznie mniej ekranu).
- Diagram drabinki pucharowej jest dostępny z klawiatury; wersja v7.2.
