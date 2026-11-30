# 2026 Dünya Kupası Simülatörü (resmî olmayan)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 8.4.1 (önceki: v8.3.7) · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tam (ağ gerekmez; gerçek sonuçlar arşivi dâhil tüm veriler tek dosyanın içindedir)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sunucusuz ve hesapsız, tek bir HTML dosyasında kurgusal bir 2026 Dünya Kupası simülatörü (48 takım, 104 maç). **FIFA ile bağlantılı değildir ve bir tahmin değildir. Simülatörün sonuçları uydurmadır; ayrı “Gerçek arşiv” sekmesi (v8.1.0) turnuvanın doğrulanmış gerçek sonuçlarını içerir ve bunlar açıkça ✅ GERÇEK olarak etiketlenmiştir.**

**Canlı uygulama:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Bir simülasyon oyunu/deneyi: uygulama, skorlar, dakikalarıyla birlikte gol atanlar, kartlar, cezalar ve maç istatistikleriyle birlikte tam bir turnuvayı (gruplar, üçüncüler, son 32 turu, son 16 turu, çeyrek finaller, yarı finaller, üçüncülük maçı ve final) rastgele üretir. Format (4’erli 12 grup, ilk iki takım ile en iyi 8 üçüncü, eleme aşamasında 32 takım) ve gruplar 11 Haziran – 19 Temmuz 2026 tarihli gerçek turnuvayı izler; **sonuçlar basit bir modelle uydurulmuştur** (her takım için öznel 1–5 güç değerleri, Poisson dağılımına uyan goller, bir tohum). Gerçek turnuva sona erdi; uygulamadaki hiçbir şey sahada gerçekte olanı yansıtmaz.

## Gerçek arşiv (v8.1.0)

Gerçek turnuva 19 Temmuz 2026’da sona erdi (İspanya, MetLife Stadyumu’nda uzatmalarda Arjantin’i 1–0 yendi; Ferran Torres, 106'; İngiltere üçüncülük maçında Fransa’yı 6–4 yendi). **📖 Gerçek arşiv** sekmesi gerçek grup tablolarını (72 grup maçı skorundan hesaplanmış), son 32 turundan finale kadar gerçek sonuçları, tarihi ve kaynakları gösterir ve ✅ GERÇEK olarak etiketlenir; diğer tüm sekmeler KURGUSAL bir “ya olsaydı” simülasyonu olarak kalır ve arşiv, gerçek şampiyonu mevcut simülasyonunuzla karşılaştırır. 2026-10-27 tarihinde web’de doğrulandı: grup skorları ve tabloları “2026 FIFA World Cup Group A–L” Wikipedia sayfalarından ve CBS Sports’tan; eleme sonuçları worldcupmatchtime.com’dan, Wikipedia ve basın haberleriyle çapraz kontrol edilerek. **F Grubu tek bir kaynağa (CBS Sports) dayanır ve “doğrulanacak” olarak işaretlenmiştir.** Gerçek turnuvanın gol atanları, kartları ve maç istatistikleri dâhil değildir. Arşivin arayüz metinleri Romence ve İngilizce olarak vardır; diğer 6 dil İngilizce metni gösterir (ana dilde doğrulanmamıştır).

8.3.0 güncellemesi: **arşiv modu** — 20 Temmuz 2026’dan itibaren (gerçek final 19 Temmuz’daydı) sayfa “Gerçek arşiv” sekmesinde (gerçek sonuçlar) açılır; bir afiş “Simülatörü aç” ve “Arşive dön” seçeneklerini sunar, seçim hatırlanır ve `?mode=sim` simülatörü zorlar. Hiçbir sonuç uydurulmaz: arşiv, sayfada hâlihazırda bulunan verileri kullanır.

8.2.0 güncellemesi: F grubu artık birden çok kaynakla doğrulanmıştır (skorlar ve nihai tablo dört kaynakla; maç tarihleri ve stadyumlar 2–3 kaynakla) ve altı maçı tarih ve stadyum gösterir. Diğer grupların tarihleri/stadyumları, gol atanları ve kartları hâlâ gösterilmemektedir (2 veya daha fazla kaynakla doğrulanmamıştır).

## Özellikler

- **Çoklu turnuva (v8.0.0):** Toplu modda 10–5000 turnuva çalıştırın (isteğe bağlı tekrarlanabilir tohum) ve her takım için son 32’ye, son 16’ya, çeyrek finale, yarı finale, finale ve şampiyonluğa ulaşan turnuvaların yüzdesini %95 örnekleme payıyla birlikte görün. Varsayılan veya Güç düzenleyicisi değerlerini kullanır. Açıkça KURGUSALDIR — tahmin değildir; CSV dışa aktarma ve ilk 10’u kopyalama.
Kodda ve tarayıcıda (başsız Chromium) doğrulandı:
- Tek tıkla tam simülasyon (“Çalıştır” düğmesi veya R tuşu), tohum görüntülenerek; geçmişteki “Yeniden oynat” aynı simülasyonu yeniden yapar (aynı tohum ve aynı güçler).
- “Zorla”: simüle edilen turnuvayı kazanması gereken bir takım seçersiniz (güç bonusu alır ve eleme sonuçları buna göre düzenlenir). Bu bir “ya olsaydı” senaryosudur, istatistiksel değeri yoktur.
- Mevcut simülasyonun özeti (şampiyon, ikinci, üçüncü, gol kralı) “Gruplar” ve “Finaller” afişinde, “📋 Özeti kopyala” düğmesiyle: simülasyonun kurgusal olduğunu belirten düz bir metin kopyalar (sayfa adresi yalnızca sayfa http/https üzerinden sunulduğunda eklenir).
- Puan durumu ve beraberlik bozma kurallarıyla gruplar (puan, ikili averaj, averaj, goller, simüle edilen kartlardan fair play, ardından tohumla kura), üçüncülerin sıralaması, resmî maç numaralandırmasıyla (M73–M104) eleme ağacı ve bir SVG diyagramı.
- Son 32 turunda üçüncülerin 495 kombinasyonluk tabloya (yönetmeliğin C Eki) göre yerleştirilmesi; kamuya açık kaynaklardan aktarılmıştır (bkz. “Sınırlar”).
- Dakikalarıyla gol atanlar (uzatmalar, penaltı, serbest vuruş, kendi kalesine gol dâhil), sarı/kırmızı kartlar, cezalar (2 sarı = 1 maç; kırmızı = 1 maç; sarılar gruplardan ve çeyrek finallerden sonra silinir), gol krallığı sıralaması.
- Eleme maçları için gösterilen olasılıklar: simülasyonun kullandığı aynı Poisson modelinden hesaplanır (tahmin değildir).
- Süzme, etiketler, 2–4 simülasyonun karşılaştırılması, toplu istatistikler, takım bazında ve ikili karşılaşma istatistikleri ile stadyum bazında istatistiklerle geçmiş (tarayıcıda en fazla 50 simülasyon).
- Toplu: 50 / 200 / 500 / 1000 simülasyon; modelin sıklıklarını gösterir (gerçek turnuva olasılıkları değil).
- Hazır ayarlar ve yerel olarak kaydedilen özel hazır ayarlarla Güç düzenleyicisi (her takım için 1–5).
- Geçmişin JSON olarak dışa/içe aktarılması; `#s=…` paylaşım bağlantısı (simülasyon adrese sıkıştırılır).
- ET ve Romanya saatiyle maç saatleri (ET + 7 saat), kompakt mod, başarımlar, yazdırma, klavye kısayolları (kılavuzdan devre dışı bırakılabilir).

## Nasıl kullanılır

1. Sayfayı açın; ilk yüklemede otomatik olarak bir simülasyon üretilir.
2. Yenisi için “🎲 Çalıştır”a (veya R’ye) basın; isteğe bağlı olarak önce “Zorla” altından bir takım seçin.
3. Sekme çubuğundaki aşamaları gezin: Gruplar, 3. sıra, R32, Son 16, Çeyrek finaller, Yarı finaller, Finaller.
4. “Geçmiş”te simülasyonları görüntüleyebilir, yeniden yapabilir (Yeniden oynat), etiketleyebilir, paylaşabilir (🔗 Paylaş), karşılaştırabilir veya silebilirsiniz.
5. “Toplu”da simülasyon sayısını seçin ve sonuç sıklıklarını okuyun.
6. “🎚️ Güçler” güç düzenleyicisini açar; değişiklikler gelecekteki simülasyonları etkiler.
7. “⬇️ Dışa aktar” geçmişi bir JSON dosyasına kaydeder; “⬆️ İçe aktar” onu yeniden yükler.
8. “?” tuşu kısayolları içeren kılavuzu açar; Esc pencereleri kapatır.

## Gizlilik ve ağ

- Ağ isteği yoktur: kodda harici `fetch`, XHR, WebSocket, betik, yazı tipi, görsel veya iframe bulamadım. Sayfa bunları engelleyen bir CSP politikası içerir (`connect-src 'none'`, `default-src 'none'`); dosyadaki tek URL, erişilmeyen SVG ad alanıdır.
- İletişime geçilen harici sunucular: **yok**. Telemetri, hesap veya çerez yoktur.
- Yerel depolama (`localStorage`, `cupa-mondiala-2026.` önekli anahtarlar): simülasyon geçmişi, özel güçler ve hazır ayarlar, ziyaret edilen sekmeler, kompakt mod, kısayol ayarı ve birkaç başarım işareti. `localStorage` engellenmişse (örneğin gizli modda), uygulama çalışır ve geçmiş yalnızca oturumda kalır. Alan dolarsa en eski simülasyonlar silinir ve bilgilendirilirsiniz.
- Not: GitHub Pages’te tüm `chiuta.github.io/...` sayfaları aynı `localStorage`’ı paylaşır (aynı köken); bu uygulamanın anahtarları öneklidir, ancak aynı alan adındaki diğer sayfalar bunları okuyabilir veya değiştirebilir.
- `#s=…` bağlantıları ve içe aktarılan JSON dosyaları güvenilmeyen veri olarak ele alınır: sınırlı boyutlar (açıldıktan sonra da), sıkı doğrulanan JSON, izin verilen değerlerden yeniden oluşturulan ve metin olarak gösterilen alanlar (XSS, “zip bomb” ve prototype pollution’a karşı koruma). Alınan bir bağlantı, içe aktarmadan önce onayınızı ister.
- Tarayıcı izinleri (kamera, konum, bildirimler vb.) istemez. Bağlantı paylaşımı panoyu yalnızca sizin eyleminizle kullanır.
- Uygulama kurulabilir bir PWA değildir: service worker’ı yoktur; yalnızca dosyayı kaydederseniz veya tarayıcı önbellekte tutarsa çevrimdışı çalışır.

## Sınırlar ve uyarılar

- **Kurgusal simülasyon.** Skorlar, goller, kartlar ve istatistikler rastgeledir. Turnuvanın gerçek sonuçları değildir ve tahmin değildir. “Toplu”daki değerler seçilen öznel güçleri yansıtır, gerçek olasılıkları değil.
- **Gerçek oyuncular.** Oyuncu adları yalnızca etiket olarak kullanılır; onlara atfedilen goller, kartlar ve cezalar uydurmadır. Uygulamadaki kadrolar resmî değildir ve doğrulanmamıştır.
- **Basitleştirilmiş model.** v7.4’ten beri modelin ortalaması maç başına ≈2,7 gol (300 simülasyonda ölçüldü: uzatmalar dâhil 2,69; son Dünya Kupalarında ≈2,6–2,8); öncesinde ≈3,7 idi. Eski simülasyonlar uygulamada işaretli kalır ve “Yeniden oynat” bunları kendi modelleriyle birebir yeniden üretir. Sakatlıklar, form veya gerçek kadrolar yoktur; penaltılar, serbest vuruşlar, kendi kalesine goller ve uzatmalar sabit yüzdelere sahiptir.
- **Takvim.** Gruplar gerçek kuraya karşılık gelir (turnuvanın Wikipedia sayfasında doğrulandı). Tarihler, stadyumlar ve saatler (ET) üçüncü taraf kamuya açık takvimlerden gelir (biri gruplar için, biri son 32 turu için, biri son 16 turundan finale kadar); son 16 turundan itibaren olan saatler uygulamanın ilk sürümündekilerdir ve bağımsız olarak doğrulanmamıştır. Hatalar olabilir.
- **Üçüncüler (C Eki).** 495 kombinasyonluk tablo Wikipedia’dan (bir yansısı dâhil) aktarılmış ve otomatik olarak doğrulanmıştır: bütünlük, her maç için uygun gruplar, belgelenmiş gerçek durumla (67. satır) uyum. Resmî FIFA PDF’si ile satır satır karşılaştırılmamıştır.
- **Beraberlik bozma.** Tam beraberlikte simülasyonun tohumuyla kura çekilir; FIFA sıralaması kullanılmaz.
- **Tohum.** mulberry32 üreteci 32 bitlik bir tohuma sahiptir: tekrarlanabilir, ancak kriptografik değildir. Birebir aynı yeniden oynatma aynı motoru varsayar; önceki sürümlerle oluşturulan simülasyonlar (uygulamada işaretli) yaklaşık bir eleme ağacı kullanmıştır ve tam olarak yeniden üretilmez.
- FIFA ile bağlantılı değildir; “FIFA”, “World Cup” ile takımların, stadyumların ve oyuncuların adları sahiplerine aittir ve yalnızca betimleyici olarak kullanılır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; sunucu veya internet gerekmez. Paylaşım bağlantıları açılan dosyanın adresini kullanır (`file://` üzerinde uzun olabilir ve diğer tarayıcılarda kullanılamayabilir).

## Lisans

MIT — bkz. `LICENSE` dosyası.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Tek bir çevrimdışı HTML dosyasında 2026 FIFA Dünya Kupası formatının (48 takım, 104 maç) resmî olmayan, kurgusal bir simülatörü. Tüm skorlar, gol atanlar, kartlar ve istatistikler, öznel takım güçlerine sahip basit bir Poisson modelinin rastgele çıktısıdır; gerçek sonuçlar veya tahminler değildir ve oyuncu adları yalnızca etikettir. Grup beraberlik bozma kuralları, resmî eleme ağacı ve üçüncülerin yerleştirilmesi (kamuya açık kaynaklardan aktarılan C Eki tablosu) uygulanmıştır; içe aktarmalar ve paylaşılan bağlantılar sıkı biçimde doğrulanır. Ağ isteği yok, telemetri yok; veriler localStorage’da kalır. FIFA ile bağlantılı değildir.

## Geçmiş / Değişiklik günlüğü

### 7.6.6 — 2026-10-23

- Erişilebilirlik: “Özeti kopyala” düğmesinin, Romence dışındaki dillerde görünen metninden farklı bir aria-label’ı artık yoktur (WCAG 2.5.3 adda etiket); açıklama başlık (title) olarak kalır; CSP özeti yeniden hesaplandı.

### 7.6.5 — 2026-10-23
- Depolama anahtarları artık uygulama önekini taşır (`cupa-mondiala-2026.*`); mevcut veriler (geçmiş, güçler, hazır ayarlar, dil, ayarlar) başlangıçta otomatik olarak taşınır ve eski `.fff.json` kopyaları hâlâ içe aktarılabilir.
- fff-kit 1.2.0: öneksiz depolama düzeltildi
- Yerel alert/confirm/prompt, erişilebilir, çevrilmiş FFF.dialog iletişim kutularıyla değiştirildi (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 7.6.1 — 2026-10-22
- Erişilebilirlik ve mobil: engelleyen tarayıcı iletişim kutuları (uyarılar, onaylar, metin istemleri), engellemeyen bildirimler ve çevrilmiş kipli iletişim kutularıyla (8 dil) değiştirildi; özet ve paylaşım bağlantısı için pano yedeği dâhil.
- Mobil: dar ekranlarda metin en az 12 px’tir ve kurgu uyarısı özetinin dokunma hedefi daha büyüktür.
- Teknik etiket artık 8 arayüz dilini listeler (dil seçicide statik seçenekler).

### 7.5.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (v7.4)
- Gol modeli yeniden kalibre edildi: Poisson yoğunlukları 0,72 ile ölçeklendi, ≈3,7’den ≈2,7 gol/maça (gösterilen olasılıklar aynı ölçeklemeyi kullanır).
- Her simülasyonun artık `gm` alanı (gol modeli) vardır; daha önce oluşturulanlar (`gm` yok) bir notla gösterilir ve “Yeniden oynat” bunları eski modelle birebir yeniden üretir (doğrulandı: aynı tohum, v7.3’tekiyle aynı skorlar). Dışa/içe aktarma `gm`’yi korur.

### 11 Ekim 2026 (v7.3)
- Simülasyonun kopyalanabilir özeti (şampiyon, ikinci, üçüncü, gol kralı) “Gruplar” ve “Finaller” afişlerinde.
- CSP: `script-src` bir SHA-256 özetine dayanır, `'unsafe-inline'` yoktur.

### 11 Ekim 2026 (v7.2)
- Uyarı çubuğu ve kontrol paneli artık işaret noktalarıdır (adlı `section`): axe 0 ihlal, `region` dâhil.
- “Zorla” listesi, 48 öğelik düz bir blok yerine gruplara (A–L) göre gruplandırılmıştır; yinelenen “⚡” öneki yoktur.
- ≤520 px ekranlarda başlık ve uyarı daha kompakttır ve kontrol paneli tek bir yatay kaydırılabilir satırdır (ekranda çok daha az yer kaplar).
- Eleme ağacı diyagramı klavyeyle odaklanabilir; sürüm v7.2.
