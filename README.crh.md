# 2026 Cian Kubogı Simulâtorı (resmiy olmağan)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 8.4.1 (evelki: v8.3.7) · **Soñki yañartuv:** 2026 senesi noyabr 22

**Vaziyet:** sabit · **Oflayn:** tam (şebeke kerek degil; aqiqiy netijeler arhivi dail, bütün malümat bir dosyanıñ içindedir)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında, serversiz ve hesapsız, 2026 Cian Kubogınıñ hayaliy simulâtorı (48 takım, 104 oyun). **FIFA ile bağlı degil ve tahmin degil. Simulâtorniñ netijeleri uydurmadır; ayrı “Aqiqiy arhiv” sekmesi (v8.1.0) turnirniñ tasdıqlanğan aqiqiy netijelerini tuta ve olar açıq ✅ AQİQİY dep işaretlengendir.**

**Canlı ilova:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Ekran körüntisi](screenshot.en.png)

## Bu nedir

Simulâtsiya oyunı/tecribesi: ilova hesaplarnen, daqiqaları ile gol urğanlarnen, kartlarnen, cezalarnen ve oyun statistikasınen tam bir turnirni (gruppalar, üçünciler, 32 takımlıq devre, 16 takımlıq devre, çeyrek finallar, yarım finallar, üçüncilik oyunı ve final) tesadüfiy yaratadır. Format (4’er takımdan 12 gruppa, ilk eki ve eñ yahşı 8 üçüncı, eleme basqıçında 32 takım) ve gruppalar 2026 senesi iyun 11 – iyul 19 künlerindeki aqiqiy turnirni taqip ete; **netijeler basit bir model ile uydurılğandır** (her takım içün 1–5 subyektiv küç, Puasson taqsimatına uyğun goller, bir tohum). Aqiqiy turnir tamamlandı; ilovadaki hiç bir şey meydanda aqiqatan olğanını aks ettirmey.

## Aqiqiy arhiv (v8.1.0)

Aqiqiy turnir 2026 senesi iyul 19 künü tamamlandı (İspaniya, MetLife stadionında qoşumça vaqıtta Arjentinanı 1–0 yeñdi; Ferran Torres, 106'; İngiltere üçüncilik oyununda Fransanı 6–4 yeñdi). **📖 Aqiqiy arhiv** sekmesi aqiqiy gruppa cedvellerini (72 gruppa oyunınıñ hesabından esaplanğan), 32 takımlıq devreden finalğa qadar aqiqiy netijelerni, tarihnı ve menbalarnı köstere ve ✅ AQİQİY dep işaretlene; diger bütün sekmeler HAYALİY “ya olsa” simulâtsiyası olıp qala ve arhiv aqiqiy şampionnı sizniñ cari simulâtsiyañız ile qıyaslay. 2026-10-27 künü internette tasdıqlandı: gruppa hesapları ve cedvelleri “2026 FIFA World Cup Group A–L” Vikipediya saifelerinden ve CBS Sports’tan; eleme netijeleri worldcupmatchtime.com’dan, Vikipediya ve matbuat haberleri ile çapraz teşkerilgen. **F gruppası bir tek menbağa (CBS Sports) dayana ve “tasdıqlanmalı” dep işaretlengendir.** Aqiqiy turnirniñ gol urğanları, kartları ve oyun statistikası kirsetilmegendir. Arhivniñ interfeys metinleri romen ve ingliz tillerinde bar; qalğan 6 til ingliz metnini köstere (ana tilinde tasdıqlanmağan).

8.3.0 yañartuvı: **arhiv rejimi** — 2026 senesi iyul 20 kününden itibaren (aqiqiy final iyul 19 künü edi) saife “Aqiqiy arhiv” sekmesinde (aqiqiy netijeler) açıla; bir afişa “Simulâtorni aç” ve “Arhivge qayt” tanlavlarını teklif ete, tanlav yadda qala ve `?mode=sim` simulâtorni mecburiy aça. Hiç bir netije uydurılmay: arhiv saifede ögünden bar olğan malümattan faydalana.

8.2.0 yañartuvı: F gruppası endi bir qaç menba ile tasdıqlandı (hesaplar ve soñki cedvel dört menba ile; oyun tarihları ve stadionlar 2–3 menba ile) ve onıñ altı oyunı tarihnı ve stadionnı köstere. Diger gruppalarnıñ tarihları/stadionları, gol urğanları ve kartları aliy de kösterilmey (2 ve daa çoq menba ile tasdıqlanmağan).

## İmkânlar

- **Çoq turnir (v8.0.0):** Toplu rejimde 10–5000 turnir çalıştırıñız (ihtiyariy tekrarlanuvcı tohum) ve her takım içün 32’ge, 16’ya, çeyrek finalğa, yarım finalğa, finalğa ve unvanğa yetken turnirlerniñ payını %95 selleme payı ile körüñiz. Kelişimsiz yahut Küç redaktorınıñ qıymetlerini qullana. Açıq HAYALİYDİR — tahmin degil; CSV ihracı ve ilk 10’nı kopiyalav.
Kodda ve brauzerde (başsız Chromium) tasdıqlandı:
- Bir basuv ile tam simulâtsiya (“Çalıştır” tuğmesi yahut R tuşı), tohum köstererek; tarihtaki “Tekrar oyna” aynı simulâtsiyanı tekrarlay (aynı tohum ve aynı küçler).
- “Mecbur et”: simulâtsiya etilgen turnirni yeñmesi kerek olğan bir takımnı tanlaysıñız (küç bonusı ala ve eleme netijeleri oña köre tertiplene). Bu bir “ya olsa” senariyasıdır, statistik qıymeti yoq.
- Cari simulâtsiyanıñ hulâsası (şampion, ikinci, üçünci, eñ çoq gol urğan) “Gruppalar” ve “Finallar” afişasında, “📋 Hulâsanı kopiyala” tuğmesi ile: simulâtsiyanıñ hayaliy olğanını bildirgen oñ metinni kopiyalay (saife adresi saife http/https boyunca berilgende ğana kosula).
- Cedvel ve beraberlik bozuv qaideleri ile gruppalar (ballar, eki taraflı netije, top farqı, goller, simulâtsiya etilgen kartlardan fair play, soñra tohum ile qura), üçüncilerniñ sıralamasi, resmiy oyun nomeratsiyası (M73–M104) ile eleme ağacı ve SVG şeması.
- Üçüncilerniñ 32 takımlıq devrede 495 kombinatsiyalı cedvelge (nizamnıñ C ilâvesi) köre yerleştirilmesi; açıq menbalardan köçürilgen (“Çekler” bölügine baqıñız).
- Daqiqaları ile gol urğanlar (qoşumça vaqıt, penalti, serbest tepme, öz qapuğa gol dail), sarı/qırmızı kartlar, cezalar (2 sarı = 1 oyun; qırmızı = 1 oyun; sarılar gruppalardan ve çeyrek finallardan soñra siline), eñ çoq gol urğanlar sıralaması.
- Eleme oyunları içün kösterilgen ihtimallikler: simulâtsiyada qullanılğan aynı Puasson modelinden esaplanğan (tahmin degil).
- Süzgüv, etiketler, 2–4 simulâtsiyanıñ qıyaslanuvı, toplu statistika, takım ve eki takımnıñ qarşılaşuv statistikası, stadion statistikası ile tarih (brauzerde eñ çoq 50 simulâtsiya).
- Toplu: 50 / 200 / 500 / 1000 simulâtsiya; modelniñ çoqluqlarını köstere (aqiqiy turnir ihtimallikleri degil).
- Hazır ayarlar ve yerli saqlanğan şahsiy hazır ayarlar ile Küç redaktorı (her takım içün 1–5).
- Tarihniñ JSON olaraq ihracı / idhalı; `#s=…` paylaşuv bağlantısı (simulâtsiya adresge sıqıştırıla).
- ET ve Romaniya saatı ile oyun saatları (ET + 7 saat), ihçam rejim, muvafaqiyetler, basıp çıqarma, klaviatura qısqa yolları (qılavuzdan ğayrıfaal etilebile).

## Nasıl qullanılır

1. Saifeni açıñız; ilk yüklengende özünden bir simulâtsiya yaratıla.
2. Yañısı içün “🎲 Çalıştır”ğa (yahut R’ge) basıñız; ihtiyariy olaraq evel “Mecbur et” altından bir takım tanlañız.
3. Sekme çubuğındaki basqıçlarnı köz aldından keçiriñiz: Gruppalar, 3-nci yer, R32, 16’lıq devre, Çeyrek finallar, Yarım finallar, Finallar.
4. “Tarih”te simulâtsiyalarnı körip, tekrarlap (Tekrar oyna), etiketlep, paylaşıp (🔗 Paylaş), qıyaslap yahut silip olasıñız.
5. “Toplu”da simulâtsiya sanını tanlañız ve netije çoqluqlarını oquñız.
6. “🎚️ Küçler” küç redaktorını aça; deñişiklikler kelecek simulâtsiyalarğa tesir ete.
7. “⬇️ İhraç et” tarihni JSON dosyasına saqlay; “⬆️ İdhal et” onı tekrar yükley.
8. “?” tuşı qısqa yollarnen qılavuzını aça; Esc penceremlerni qapata.

## Mahremlik ve şebeke

- Şebeke soraları yoq: kodda tışqı `fetch`, XHR, WebSocket, skript, yazı çeşidi, resim yahut iframe tapmadım. Saifede olarnı mıtalâ eten bir CSP siyaseti bar (`connect-src 'none'`, `default-src 'none'`); dosyadaki bir tek URL — açılmağan SVG isim alanıdır.
- Alâqağa keçilgen tışqı serverler: **yoq**. Telemetriya, hesap yahut cookie yoq.
- Yerli saqlav (`localStorage`, `cupa-mondiala-2026.` ön ekli açarlar): simulâtsiya tarihi, şahsiy küçler ve hazır ayarlar, ziyaret etilgen sekmeler, ihçam rejim, qısqa yol ayarı ve bir qaç muvafaqiyet işareti. `localStorage` mıtalâ etilgen olsa (meselâ hususiy rejimde), ilova çalışa ve tarih ancaq seansta qala. Yer toldursa, eñ eski simulâtsiyalar siline ve size haber berile.
- Not: GitHub Pages’te bütün `chiuta.github.io/...` saifeleri aynı `localStorage`’nı paylaşa (aynı menşe); bu ilovanıñ açarları ön ekli, amma aynı domendeki diger saifeler olarnı oqup yahut deñiştirip olur.
- `#s=…` bağlantıları ve idhal etilgen JSON dosyaları ışanılmağan malümat olaraq qabul etile: sıñırlı ölçüler (açqandan soñra da), qatı tasdıqlanğan JSON, ruhset etilgen qıymetlerden yañıdan tikilgen ve metin olaraq kösterilgen saalar (XSS, “zip bomb” ve prototype pollution’dan qorçalav). Alınğan bağlantı idhaldan evel tasdığıñıznı soray.
- Brauzer ruhsetlerini (kamera, yer, bildirimler ve ilâh.) soramay. Bağlantı paylaşuvı panoni ancaq sizniñ areketiñiz ile qullana.
- İlova qurulabilir PWA degil: service worker’ı yoq; ancaq dosyanı saqlasañız yahut brauzer keşte tutsa, oflayn çalışa.

## Çekler ve tenbiler

- **Hayaliy simulâtsiya.** Hesaplar, goller, kartlar ve statistika tesadüfiydir. Olar turnirniñ aqiqiy netijeleri degil ve tahmin degil. “Toplu”daki qıymetler tanlanğan subyektiv küçlerni aks ete, aqiqiy ihtimalliklerni degil.
- **Aqiqiy oyuncılar.** Oyuncı atları ancaq etiket olaraq qullanıla; olarğa nisbet etilgen goller, kartlar ve cezalar uydurmadır. İlovadaki kadrolar resmiy degil ve tasdıqlanmağan.
- **Basitleştirilgen model.** v7.4’ten berli modelniñ ortaçası oyun başına ≈2,7 gol (300 simulâtsiyada ölçüldi: qoşumça vaqıt dail 2,69; soñki Cian Kubogılarında ≈2,6–2,8); evelden ≈3,7 edi. Eski simulâtsiyalar ilovada işaretli qala ve “Tekrar oyna” olarnı öz modelleri ile tamamen tekrarlay. Yaralanuvlar, form yahut aqiqiy kadrolar yoq; penaltiler, serbest tepmeler, öz qapuğa goller ve qoşumça vaqıt sabit payğa saip.
- **Taqvim.** Gruppalar aqiqiy qura çekmege uyğun (turnirniñ Vikipediya saifesinde tasdıqlandı). Tarihlar, stadionlar ve saatler (ET) üçünci taraf açıq taqvimlerinden alına (biri gruppalar içün, biri 32 takımlıq devre içün, biri 16 takımlıq devreden finalğa qadar); 16 takımlıq devreden berli saatler ilovanıñ ilk versiyasındakilerdir ve mustaqil tasdıqlanmağan. Hatalar ola bile.
- **Üçünciler (C ilâvesi).** 495 kombinatsiyalı cedvel Vikipediyadan (onıñ aynasını da qoşıp) köçürildi ve avtomatik tasdıqlandı: tamamlıq, her oyun içün muvafıq gruppalar, hüccetlengen aqiqiy alğa (67-nci satır) uyğunlıq. Resmiy FIFA PDF’i ile satır-satır qıyaslanmadı.
- **Beraberlik bozuv.** Tam beraberlikte simulâtsiyanıñ tohumı ile qura çekile; FIFA sıralaması qullanılmay.
- **Tohum.** mulberry32 yaratıcısı 32 bitlik tohumğa saip: tekrarlanuvcı, amma kriptografik degil. Aynen tekrar oynav aynı motornı tahmin ete; evelki versiyalarnen yaratılğan simulâtsiyalar (ilovada işaretli) yaqınlaştırılğan eleme ağacını qullandı ve tamamen tekrarlanmay.
- FIFA ile bağlı degil; “FIFA”, “World Cup” ve takımlarnıñ, stadionlarnıñ ve oyuncılarnıñ atları saiplerine ait ve ancaq tasvirleyici olaraq qullanıla.

## Yerli / oflayn çalıştıruv

`index.html` dosyasını endiriñiz ve brauzerde açıñız; server yahut internet kerek degil. Paylaşuv bağlantıları açılğan dosyanıñ adresini qullana (`file://` üzerinde uzun ola ve diger brauzerlerde yaramay bilir).

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız.

## Muarrir

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Bir oflayn HTML dosyasında 2026 FIFA Cian Kubogı formatınıñ (48 takım, 104 oyun) resmiy olmağan, hayaliy simulâtorı. Bütün hesaplar, gol urğanlar, kartlar ve statistika subyektiv takım küçleri ile basit bir Puasson modelinin tesadüfiy çıqtısıdır; aqiqiy netijeler yahut tahminler degil ve oyuncı atları ancaq etikettir. Gruppa beraberlik bozuv qaideleri, resmiy eleme ağacı ve üçüncilerniñ yerleştirilmesi (açıq menbalardan köçürilgen C ilâvesi cedveli) amelge ketirilgen; idhallar ve paylaşılğan bağlantılar qatı tasdıqlana. Şebeke soraları yoq, telemetriya yoq; malümat localStorage’da qala. FIFA ile bağlı degil.

## Tarih / Deñişiklikler jurnalı

### 7.6.6 — 2026-10-23

- Erişilebilirlik: “Hulâsanı kopiyala” tuğmesiniñ romen tilinden başqa tillerde körünğen metinden farqlı aria-label’ı endi yoq (WCAG 2.5.3 adda etiket); añlatma title olaraq qala; CSP heşi yañıdan esaplandı.

### 7.6.5 — 2026-10-23
- Saqlav açarları endi ilova ön ekini taşıy (`cupa-mondiala-2026.*`); mevcut malümat (tarih, küçler, hazır ayarlar, til, ayarlar) başlanğıçta özünden köçürile ve eski `.fff.json` nusıhaları aliy de idhal etilebile.
- fff-kit 1.2.0: ön eksiz saqlav tüzetildi
- Yerli alert/confirm/prompt erişilebilir, tercime etilgen FFF.dialog diyalogları ile deñiştirildi (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: tuqunuv ğedefleri ve eñ az metin ölçüsi; tuqunuv ğedefleri/metin tüzetildi

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking’ge qarşı qorçalav

### 7.6.1 — 2026-10-22
- Erişilebilirlik ve mobil: mıtalâ etken brauzer diyalogları (tenbiler, tasdıqlavlar, metin soraları) mıtalâ etmegen bildirimler ve tercime etilgen modal diyaloglar (8 til) ile deñiştirildi, hulâsa ve paylaşuv bağlantısı içün pano yedegi dail.
- Mobil: dar ekranlarda metin eñ az 12 px ve hayal tenbisi hulâsasınıñ tuqunuv ğedefi daa büyük.
- Teknik etiket endi 8 interfeys tilini sanay (til tanlavında statik tanlavlar).

### 7.5.0 — 2026-10-14
- Yedek ve malümat etiketleme (fff-kit).

### 2026 senesi oktyabr 12 (v7.4.1)
- 7.4.1 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovada kösterile

### 2026 senesi oktyabr 11 (v7.4)
- Gol modeli yañıdan sazlandı: Puasson yoğunlıqları 0,72 ile ölçeklendi, ≈3,7’den ≈2,7 gol/oyunğa (kösterilgen ihtimallikler aynı ölçeklemeni qullana).
- Her simulâtsiyanıñ endi `gm` saası (gol modeli) bar; evelden yaratılğanlar (`gm` yoq) bir not ile kösterile ve “Tekrar oyna” olarnı eski model ile aynen tekrarlay (tasdıqlandı: aynı tohum, v7.3’tekinen aynı hesaplar). İhraç/idhal `gm`’ni saqlay.

### 2026 senesi oktyabr 11 (v7.3)
- Simulâtsiyanıñ kopiyalanuvcı hulâsası (şampion, ikinci, üçünci, eñ çoq gol urğan) “Gruppalar” ve “Finallar” afişalarında.
- CSP: `script-src` SHA-256 heşine dayana, `'unsafe-inline'` yoq.

### 2026 senesi oktyabr 11 (v7.2)
- Tenbi çubuğı ve idare paneli endi işaret noqtalarıdır (adlı `section`): axe 0 bozuv, `region` dail.
- “Mecbur et” cedveli 48 qıymetlik düz blok yerine gruppalar (A–L) boyunca toplandı; tekrarlanğan “⚡” ön eki yoq.
- ≤520 px ekranlarda başlıq ve tenbi daa ihçam ve idare paneli bir tek ufqiy aydalğan sıra (ekrannıñ çoq daa az yerini tuta).
- Eleme ağacı şeması klaviatura ile fokuslanabile; versiya v7.2.
